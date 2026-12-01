/**
 * Dual-mode Sync Engine for Furoshiki x Kyo-Yuzen Presentation (Host <-> Mobile Controller)
 * Supports:
 *  1) Local LAN mode via server.py (/api/hosts, SSE /events)
 *  2) Cloud Online mode via MQTT over WSS (broker.emqx.io)
 *  3) Same-Browser tabs via BroadcastChannel
 */
(function (global) {
  const MQTT_BROKER = 'wss://broker.emqx.io:8084/mqtt';
  const TOPIC_PREFIX = 'furoshiki-cmru29/v1';
  const BC_NAME = 'furoshiki-cmru29-channel';

  async function probeLocalServer() {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 1200);
      const res = await fetch('/api/info', { signal: ctrl.signal, cache: 'no-store' });
      clearTimeout(timer);
      if (!res.ok) return null;
      const data = await res.json();
      if (data && data.mode === 'local') return data;
    } catch (_) {}
    return null;
  }

  function createMqttClient(onReady, onMessage) {
    if (typeof global.mqtt === 'undefined') return null;
    try {
      const clientId = 'furo29_' + Math.random().toString(16).slice(2, 10);
      const client = global.mqtt.connect(MQTT_BROKER, {
        clientId,
        clean: true,
        connectTimeout: 5000,
        reconnectPeriod: 4000
      });
      client.on('connect', () => onReady && onReady(client));
      client.on('message', (topic, payload) => {
        try {
          onMessage && onMessage(topic, JSON.parse(payload.toString()));
        } catch (_) {}
      });
      return client;
    } catch (_) {
      return null;
    }
  }

  class SlideHostSync {
    constructor(options) {
      this.onCommand = options.onCommand || (() => {});
      this.onTransportChange = options.onTransportChange || (() => {});
      this.hostId = sessionStorage.getItem('furo29_host_id') || ('FK-' + Math.random().toString(36).slice(2, 6).toUpperCase());
      sessionStorage.setItem('furo29_host_id', this.hostId);
      this.hostName = options.hostName || `風呂敷 × 京友禅 (${this.hostId})`;
      this.state = {
        hostId: this.hostId,
        name: this.hostName,
        slideIndex: 0,
        totalSlides: options.totalSlides || 9,
        slideTitle: '',
        showQr: false,
        updatedAt: Date.now()
      };
      this.localInfo = null;
      this.mqttClient = null;
      this.mqttConnected = false;
      this.sse = null;
      this.bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(BC_NAME) : null;
    }

    async start() {
      this.localInfo = await probeLocalServer();

      if (this.bc) {
        this.bc.onmessage = (ev) => {
          const msg = ev.data;
          if (!msg) return;
          if (msg.type === 'discover_ping') {
            this.bc.postMessage({ type: 'host_announce', host: { ...this.state, source: 'browser', lastSeen: Date.now() / 1000 } });
          } else if (msg.type === 'command' && msg.hostId === this.hostId) {
            this.onCommand(msg.command);
          }
        };
      }

      if (this.localInfo) {
        this.connectLocalSSE();
      }

      this.mqttClient = createMqttClient(
        (client) => {
          this.mqttConnected = true;
          client.subscribe(`${TOPIC_PREFIX}/cmd/${this.hostId}`);
          this.publishPresence();
          this.notifyTransport();
        },
        (topic, data) => {
          if (topic === `${TOPIC_PREFIX}/cmd/${this.hostId}`) {
            this.onCommand(data);
          }
        }
      );

      await this.publishPresence();
      this.heartbeatTimer = setInterval(() => this.publishPresence(), 4000);
      this.notifyTransport();
      return this.getControlUrl();
    }

    notifyTransport() {
      this.onTransportChange({
        local: Boolean(this.localInfo),
        cloud: this.mqttConnected,
        lanIp: this.localInfo ? this.localInfo.lanIp : null,
        controlUrl: this.getControlUrl()
      });
    }

    getControlUrl() {
      if (this.localInfo && this.localInfo.controlUrl) {
        return `${this.localInfo.controlUrl}?host=${encodeURIComponent(this.hostId)}`;
      }
      const url = new URL('control.html', global.location.href);
      url.searchParams.set('host', this.hostId);
      return url.toString();
    }

    connectLocalSSE() {
      if (this.sse) this.sse.close();
      this.sse = new EventSource(`/api/hosts/${encodeURIComponent(this.hostId)}/events`);
      this.sse.addEventListener('command', (ev) => {
        try {
          const cmd = JSON.parse(ev.data);
          this.onCommand(cmd);
        } catch (_) {}
      });
    }

    updateState(partial) {
      this.state = {
        ...this.state,
        ...partial,
        hostId: this.hostId,
        name: this.hostName,
        updatedAt: Date.now()
      };
      this.publishPresence();
    }

    async publishPresence() {
      const payload = { ...this.state, lastSeen: Date.now() / 1000 };

      if (this.bc) {
        this.bc.postMessage({ type: 'host_announce', host: { ...payload, source: 'browser' } });
      }

      if (this.localInfo) {
        try {
          await fetch('/api/hosts/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        } catch (_) {}
      }

      if (this.mqttClient && this.mqttConnected) {
        this.mqttClient.publish(`${TOPIC_PREFIX}/hosts/${this.hostId}`, JSON.stringify({ ...payload, source: 'cloud' }));
        this.mqttClient.publish(`${TOPIC_PREFIX}/state/${this.hostId}`, JSON.stringify(payload), { retain: true });
      }
    }
  }

  class SlideControllerSync {
    constructor(options) {
      this.onHostsList = options.onHostsList || (() => {});
      this.onStateUpdate = options.onStateUpdate || (() => {});
      this.onTransportChange = options.onTransportChange || (() => {});
      this.localInfo = null;
      this.mqttClient = null;
      this.mqttConnected = false;
      this.discovered = new Map();
      this.activeHostId = null;
      this.sse = null;
      this.bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(BC_NAME) : null;
    }

    async start() {
      this.localInfo = await probeLocalServer();

      if (this.bc) {
        this.bc.onmessage = (ev) => {
          const msg = ev.data;
          if (!msg) return;
          if (msg.type === 'host_announce' && msg.host) {
            this.upsertHost(msg.host);
            if (msg.host.hostId === this.activeHostId) {
              this.onStateUpdate(msg.host);
            }
          }
        };
      }

      this.mqttClient = createMqttClient(
        (client) => {
          this.mqttConnected = true;
          client.subscribe(`${TOPIC_PREFIX}/hosts/+`);
          if (this.activeHostId) {
            client.subscribe(`${TOPIC_PREFIX}/state/${this.activeHostId}`);
          }
          this.notifyTransport();
        },
        (topic, data) => {
          if (topic.startsWith(`${TOPIC_PREFIX}/hosts/`)) {
            this.upsertHost({ ...data, source: 'cloud', lastSeen: Date.now() / 1000 });
          } else if (this.activeHostId && topic === `${TOPIC_PREFIX}/state/${this.activeHostId}`) {
            this.onStateUpdate(data);
          }
        }
      );

      await this.scanHosts();
      this.scanTimer = setInterval(() => this.scanHosts(), 3500);
      this.notifyTransport();
    }

    notifyTransport() {
      this.onTransportChange({
        local: Boolean(this.localInfo),
        cloud: this.mqttConnected
      });
    }

    upsertHost(host) {
      if (!host || !host.hostId) return;
      const prev = this.discovered.get(host.hostId);
      const mergedSource = prev && prev.source === 'lan' ? 'lan' : (host.source || 'cloud');
      this.discovered.set(host.hostId, {
        ...host,
        source: mergedSource,
        _receivedAt: Date.now()
      });
      this.emitHosts();
    }

    emitHosts() {
      const now = Date.now();
      const valid = [];
      for (const [id, info] of this.discovered.entries()) {
        if (now - info._receivedAt > 18000) {
          this.discovered.delete(id);
        } else {
          valid.push(info);
        }
      }
      valid.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      this.onHostsList(valid);
    }

    async scanHosts() {
      if (this.bc) {
        this.bc.postMessage({ type: 'discover_ping' });
      }
      if (this.localInfo) {
        try {
          const res = await fetch('/api/hosts', { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            (data.hosts || []).forEach((h) => this.upsertHost({ ...h, source: 'lan' }));
          }
        } catch (_) {}
      }
      this.emitHosts();
    }

    async connectToHost(hostId) {
      this.activeHostId = hostId;

      if (this.sse) {
        this.sse.close();
        this.sse = null;
      }

      if (this.localInfo) {
        try {
          const res = await fetch(`/api/hosts/${encodeURIComponent(hostId)}/state`, { cache: 'no-store' });
          if (res.ok) {
            const data = await res.json();
            if (data.host) this.onStateUpdate(data.host);
          }
        } catch (_) {}

        this.sse = new EventSource(`/api/hosts/${encodeURIComponent(hostId)}/events`);
        this.sse.addEventListener('state', (ev) => {
          try {
            this.onStateUpdate(JSON.parse(ev.data));
          } catch (_) {}
        });
      }

      if (this.mqttClient && this.mqttConnected) {
        this.mqttClient.subscribe(`${TOPIC_PREFIX}/state/${hostId}`);
      }

      const cached = this.discovered.get(hostId);
      if (cached) this.onStateUpdate(cached);
    }

    async sendCommand(type, payload = {}) {
      if (!this.activeHostId) return;
      const cmd = { type, payload, sentAt: Date.now() };

      if (this.bc) {
        this.bc.postMessage({ type: 'command', hostId: this.activeHostId, command: cmd });
      }

      if (this.localInfo) {
        try {
          await fetch(`/api/hosts/${encodeURIComponent(this.activeHostId)}/command`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cmd)
          });
        } catch (_) {}
      }

      if (this.mqttClient && this.mqttConnected) {
        this.mqttClient.publish(`${TOPIC_PREFIX}/cmd/${this.activeHostId}`, JSON.stringify(cmd));
      }
    }
  }

  global.SlideHostSync = SlideHostSync;
  global.SlideControllerSync = SlideControllerSync;
})(window);
