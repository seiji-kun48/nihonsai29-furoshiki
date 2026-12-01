#!/usr/bin/env python3
"""
Lightweight LAN + Static HTTP server for Furoshiki x Kyo-Yuzen Presentation (Nihonsai CMRU 29).
Provides zero-dependency Host discovery, live state sync, and SSE push for mobile controllers.
"""
import http.server
import json
import os
import queue
import socket
import socketserver
import threading
import time
import urllib.parse
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent
PORT = int(os.environ.get("PORT", "8129"))
HOST_TTL_SECONDS = 18.0

lock = threading.Lock()
hosts = {}  # hostId -> dict
sse_clients = {}  # hostId -> list[queue.Queue]


def get_lan_ip() -> str:
    try:
        sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        sock.settimeout(0.5)
        sock.connect(("8.8.8.8", 80))
        ip = sock.getsockname()[0]
        sock.close()
        return ip
    except Exception:
        return "127.0.0.1"


def prune_hosts_locked():
    now = time.time()
    stale = [hid for hid, info in hosts.items() if now - info.get("lastSeen", 0) > HOST_TTL_SECONDS]
    for hid in stale:
        del hosts[hid]


def broadcast_event(host_id: str, event_name: str, payload: dict):
    msg = f"event: {event_name}\ndata: {json.dumps(payload, ensure_ascii=False)}\n\n".encode("utf-8")
    with lock:
        queues = list(sse_clients.get(host_id, []))
    for q in queues:
        try:
            q.put_nowait(msg)
        except queue.Full:
            pass


class PresentationHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT_DIR), **kwargs)

    def log_message(self, format, *args):
        pass

    def send_json(self, status: int, data: dict):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.end_headers()
        self.wfile.write(body)

    def read_json_body(self) -> dict:
        length = int(self.headers.get("Content-Length", "0") or "0")
        if length <= 0:
            return {}
        raw = self.rfile.read(length)
        return json.loads(raw.decode("utf-8"))

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.end_headers()

    def do_GET(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/info":
            lan_ip = get_lan_ip()
            self.send_json(200, {
                "mode": "local",
                "lanIp": lan_ip,
                "port": PORT,
                "hostUrl": f"http://{lan_ip}:{PORT}/host.html",
                "controlUrl": f"http://{lan_ip}:{PORT}/control.html",
            })
            return

        if path == "/api/hosts":
            with lock:
                prune_hosts_locked()
                items = sorted(hosts.values(), key=lambda x: x.get("createdAt", 0), reverse=True)
            self.send_json(200, {"hosts": items})
            return

        if path.startswith("/api/hosts/") and path.endswith("/state"):
            host_id = urllib.parse.unquote(path[len("/api/hosts/"):-len("/state")])
            with lock:
                prune_hosts_locked()
                info = hosts.get(host_id)
            if not info:
                self.send_json(404, {"error": "Host not found"})
                return
            self.send_json(200, {"host": info})
            return

        if path.startswith("/api/hosts/") and path.endswith("/events"):
            host_id = urllib.parse.unquote(path[len("/api/hosts/"):-len("/events")])
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream; charset=utf-8")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Connection", "keep-alive")
            self.send_header("Access-Control-Allow-Origin", "*")
            self.end_headers()

            q = queue.Queue(maxsize=64)
            with lock:
                sse_clients.setdefault(host_id, []).append(q)
                current_host = hosts.get(host_id)

            try:
                if current_host:
                    init_msg = f"event: state\ndata: {json.dumps(current_host, ensure_ascii=False)}\n\n".encode("utf-8")
                    self.wfile.write(init_msg)
                    self.wfile.flush()
                while True:
                    try:
                        msg = q.get(timeout=10.0)
                        self.wfile.write(msg)
                        self.wfile.flush()
                    except queue.Empty:
                        self.wfile.write(b": keepalive\n\n")
                        self.wfile.flush()
            except Exception:
                pass
            finally:
                with lock:
                    lst = sse_clients.get(host_id, [])
                    if q in lst:
                        lst.remove(q)
            return

        if path == "/":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        path = parsed.path

        if path == "/api/hosts/register":
            try:
                data = self.read_json_body()
            except Exception:
                self.send_json(400, {"error": "Invalid JSON"})
                return
            host_id = str(data.get("hostId", "")).strip()
            if not host_id:
                self.send_json(400, {"error": "hostId required"})
                return
            now = time.time()
            with lock:
                prune_hosts_locked()
                existing = hosts.get(host_id, {})
                entry = {
                    "hostId": host_id,
                    "name": data.get("name") or existing.get("name") or f"Furoshiki Host ({host_id})",
                    "slideIndex": int(data.get("slideIndex", existing.get("slideIndex", 0))),
                    "totalSlides": int(data.get("totalSlides", existing.get("totalSlides", 9))),
                    "slideTitle": data.get("slideTitle", existing.get("slideTitle", "")),
                    "showQr": bool(data.get("showQr", existing.get("showQr", True))),
                    "createdAt": existing.get("createdAt", now),
                    "lastSeen": now,
                    "source": "lan",
                }
                hosts[host_id] = entry
            broadcast_event(host_id, "state", entry)
            self.send_json(200, {"ok": True, "host": entry})
            return

        if path.startswith("/api/hosts/") and path.endswith("/command"):
            host_id = urllib.parse.unquote(path[len("/api/hosts/"):-len("/command")])
            try:
                cmd = self.read_json_body()
            except Exception:
                self.send_json(400, {"error": "Invalid JSON"})
                return
            cmd["timestamp"] = time.time()
            broadcast_event(host_id, "command", cmd)
            self.send_json(200, {"ok": True})
            return

        self.send_json(404, {"error": "Unknown endpoint"})


class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True


if __name__ == "__main__":
    lan_ip = get_lan_ip()
    print("=" * 62)
    print("  Furoshiki x Kyo-Yuzen Presentation Server (Nihonsai CMRU 29)")
    print("=" * 62)
    print(f"  Launcher : http://localhost:{PORT}/")
    print(f"  Host (PC): http://localhost:{PORT}/host.html")
    print(f"  Mobile   : http://{lan_ip}:{PORT}/control.html")
    print("=" * 62)
    server = ThreadedHTTPServer(("0.0.0.0", PORT), PresentationHandler)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping server...")
        server.server_close()
