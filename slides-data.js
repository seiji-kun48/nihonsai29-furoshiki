/**
 * Slide Data for Furoshiki x Kyo-Yuzen Presentation — Nihonsai CMRU ครั้งที่ 29
 * Styled after Musubi-Kyoto (Indigo, Washi, Akane Vermilion, Hinoki Wood, Thai-Japanese patterns)
 */
const ICONS = {
  noren: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18"/><path d="M5 5v12l3-2 3 2V5"/><path d="M13 5v12l3-2 3 2V5"/></svg>`,
  brush: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.37 2.63 14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3Z"/><path d="M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7"/></svg>`,
  laptop: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>`,
  cloth: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6c4-2 12 2 16 0v12c-4 2-12-2-16 0Z"/><path d="M8 9l8 6M16 9l-8 6" opacity="0.6"/></svg>`,
  bulb: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/></svg>`,
  pen: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/></svg>`,
  stencil: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="12" cy="12" r="4"/><path d="M12 5v2M12 17v2M5 12h2M17 12h2"/></svg>`,
  pin: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l3 2"/></svg>`,
  chat: `<svg class="svg-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`
};

window.FUROSHIKI_SLIDES = [
  {
    id: 1,
    section: 'Title',
    shortTitle: '1. หน้าปก',
    kicker: 'NIHONSAI CMRU ครั้งที่ 29 • แผนงานฝ่ายฟุโรชิกิ',
    title: 'ฝ่ายฟุโรชิกิ (Furoshiki × Kyo-Yuzen)',
    jpSubtitle: '風呂敷 × 京友禅 — แผนการดำเนินงานและแนวคิดการจัดซุ้ม',
    speakerNotes:
      'สวัสดีครับ/ค่ะ วันนี้ฝ่ายฟุโรชิกิขอนำเสนอแนวคิดการจัดซุ้มสำหรับงาน Nihonsai CMRU ครั้งที่ 29 โดยปีนี้เราผสมผสานเสน่ห์ผ้าห่อฟุโรชิกิเข้ากับศิลปะการเพนต์ผ้า Kyo-Yuzen และลวดลายไทย–ญี่ปุ่นครับ/ค่ะ',
    render: () => `
      <div class="bold-cover">
        <div class="bold-cover-top">
          แผนการดำเนินงานและแนวคิดการจัดซุ้ม <strong>ฝ่ายฟุโรชิกิ (Furoshiki × Kyo-Yuzen)</strong> สำหรับงาน Nihonsai CMRU ครั้งที่ 29
          ผสานรากเหง้าจากโรงอาบน้ำญี่ปุ่น (Sento) สู่เวิร์กชอปเพนต์ผ้าและห่อผ้าลวดลายไทย–ญี่ปุ่น พร้อมระบบจำลองงบประมาณ
        </div>

        <div class="bold-cover-center">
          <!-- Low-Contrast Seigaiha Cover Accent Band -->
          <div class="pattern-seigaiha" aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); height: 148px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--gold-hairline); pointer-events: none; z-index: 0;"></div>

          <!-- Subtle Flying Cranes Accent -->
          <svg class="cranes-accent" style="left: 10px; top: 24px; width: 130px;" viewBox="0 0 140 80" aria-hidden="true">
            <path d="M10 62 Q22 50 34 58 Q24 62 10 62 Z" fill="#7B2824" opacity="0.75"/>
            <path d="M46 42 Q62 24 76 36 Q60 44 46 42 Z" fill="#7B2824" opacity="0.85"/>
            <path d="M88 22 Q108 6 124 18 Q105 26 88 22 Z" fill="#7B2824"/>
          </svg>

          <div class="bold-cover-word" style="position: relative; z-index: 1;">FUROSHIKI</div>

          <div class="bold-cover-art">
            <svg viewBox="0 0 300 280" width="255" height="238" aria-label="Furoshiki Wrap Illustration">
              <defs>
                <pattern id="seigaihaRed" width="32" height="16" patternUnits="userSpaceOnUse">
                  <rect width="32" height="16" fill="#7B2824"/>
                  <circle cx="16" cy="16" r="14" fill="none" stroke="#E8E7E5" stroke-width="1.2" opacity="0.4"/>
                  <circle cx="16" cy="16" r="9" fill="none" stroke="#E8E7E5" stroke-width="1.2" opacity="0.4"/>
                  <circle cx="0" cy="16" r="14" fill="none" stroke="#E8E7E5" stroke-width="1.2" opacity="0.4"/>
                  <circle cx="32" cy="16" r="14" fill="none" stroke="#E8E7E5" stroke-width="1.2" opacity="0.4"/>
                </pattern>
              </defs>
              <path d="M46 170 Q42 102 150 88 Q258 102 254 170 Q252 245 150 255 Q48 245 46 170 Z" fill="url(#seigaihaRed)" stroke="#FFFFFF" stroke-width="3"/>
              <path d="M60 190 Q150 226 240 190" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
              <path d="M150 94 C114 44, 68 54, 84 98 C96 118, 132 110, 150 94 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="2.5"/>
              <path d="M150 94 C186 44, 232 54, 216 98 C204 118, 168 110, 150 94 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="2.5"/>
              <ellipse cx="150" cy="96" rx="18" ry="13" fill="#FFFFFF" stroke="#7B2824" stroke-width="2.5"/>
            </svg>
          </div>
        </div>

        <div class="bold-cover-bottom">
          <div>
            ธีมซุ้ม: โรงอาบน้ำ Sento × ผ้าไทย–ญี่ปุ่น<br/>
            กิจกรรม: เพนต์ผ้า Kyo-Yuzen + สอนห่อผ้า
          </div>
          <div style="text-align: right;">
            นำเสนอโดย<br/>
            ฝ่ายฟุโรชิกิ • Nihonsai CMRU ครั้งที่ 29
          </div>
        </div>
      </div>
    `
  },
  {
    id: 2,
    section: 'Concept & Booth Theme',
    shortTitle: '2. ที่มาและธีมซุ้ม',
    kicker: 'CONCEPT & BOOTH THEME',
    title: 'จาก "โรงอาบน้ำ" สู่ธีมซุ้มฟุโรชิกิ',
    jpSubtitle: '風呂敷の由来と銭湯テーマ — ที่มาของคำและความเชื่อมโยงทางวัฒนธรรม',
    speakerNotes:
      'ที่มาของคำว่า ฟุโรชิกิ มาจากคำว่า 風呂 (Furo) ที่แปลว่า การอาบน้ำ เพราะในอดีตคนญี่ปุ่นใช้ผ้าผืนนี้ปูรองนั่งและห่อเสื้อผ้าเวลาไปโรงอาบน้ำสาธารณะ (Sento) เราจึงหยิบจุดนี้มาทำเป็นธีมซุ้มจำลองห้องเปลี่ยนเสื้อผ้าโรงอาบน้ำที่มีม่านโนเร็น ゆ และตกแต่งด้วยผ้าลายไทย–ญี่ปุ่นตามภาพตัวอย่างครับ/ค่ะ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">CONCEPT & BOOTH THEME</div>
        <h2 class="slide-title">จาก "โรงอาบน้ำ" สู่ธีมซุ้มฟุโรชิกิ</h2>
        <div class="slide-subtitle-jp">風呂敷 (Furoshiki) × 銭湯 (Sento Locker Room)</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 20px;">
        <div style="display: flex; flex-direction: column; gap: 14px;">
          <div class="kanji-callout" style="margin-bottom: 0;">
            <div class="kanji-big">風呂敷</div>
            <div>
              <div style="font-size: 15.5px; font-weight: 800; color: var(--indigo);">ที่มาของคำว่า "ฟุโรชิกิ"</div>
              <div style="font-size: 14px; color: var(--sumi); line-height: 1.5; margin-top: 3px;">
                <strong>風呂 (Furo)</strong> = "การอาบน้ำ" และ <strong>敷 (Shiki)</strong> = "ปู/รอง" เดิมใช้ห่อเสื้อผ้าและของใช้เมื่อไปโรงอาบน้ำสาธารณะ
              </div>
            </div>
          </div>

          <div class="washi-card indigo-accent" style="padding: 18px 20px; flex: 1;">
            <h3 style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${ICONS.noren} ธีมตกแต่งซุ้ม: โรงอาบน้ำญี่ปุ่น (Sento)
            </h3>
            <p style="font-size: 14.5px; line-height: 1.55;">
              จำลองบรรยากาศห้องแต่งตัว Sento พร้อมม่านโนเร็นสัญลักษณ์ <strong>ゆ (Yu)</strong> ชั้นไม้และตะกร้าหวายวางผ้าตัวอย่าง เป็นมุมถ่ายภาพและเล่าประวัติฟุโรชิกิได้ทันที
            </p>
          </div>

          <div class="washi-card akane-accent" style="padding: 18px 20px; flex: 1;">
            <h3 style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              ${ICONS.cloth} การผสานลวดลายผ้าไทย–ญี่ปุ่น
            </h3>
            <ul class="bullet-list" style="gap: 6px;">
              <li style="font-size: 14px;"><strong>ฝั่งญี่ปุ่น:</strong> ลายคลื่น Seigaiha, ลายใบกัญชง Asanoha, ดอกซากุระ</li>
              <li style="font-size: 14px;"><strong>ฝั่งไทย:</strong> ลายประจำยาม, ลายกนก และโทนสีผ้าทอพื้นเมือง</li>
            </ul>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 12px; justify-content: space-between;">
          <div class="booth-photo-card pattern-asanoha" style="padding: 12px; border-color: var(--gold-hairline);">
            <div class="pattern-seigaiha" aria-hidden="true" style="height: 8px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid rgba(123, 40, 36, 0.14);"></div>
            <div class="booth-photo-frame" style="height: 252px; box-shadow: inset 0 0 0 1px rgba(184, 149, 82, 0.4);">
              <img src="assets/booth-concept.jpg" alt="ภาพจำลองการจัดซุ้ม Furoshiki x Kyoyuzen" />
            </div>
            <div class="booth-photo-caption">
              <strong>ภาพจำลองแนวคิดซุ้ม Furoshiki × Kyōyuzen</strong>
              <span>โซนห่อผ้า (ซ้าย) • โซนเพนต์ผ้า (ขวา)</span>
            </div>
          </div>

          <div class="note-banner pattern-shippou" style="margin-top: 0; padding: 10px 14px; font-size: 13.5px;">
            ${ICONS.bulb}
            <span><strong>จุดเด่นของซุ้ม:</strong> ม่านโนเร็นและผ้าแขวนลายไทย–ญี่ปุ่นดึงดูดสายตาจากระยะไกล พร้อมโต๊ะเวิร์กชอป 2 ฝั่งชัดเจน</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 3,
    section: 'Why Kyo-Yuzen',
    shortTitle: '3. ที่มากิจกรรม',
    kicker: 'WHY PAINTING & KYO-YUZEN?',
    title: 'ยกระดับกิจกรรม: จากการพับ สู่การสร้างลายผ้า',
    jpSubtitle: '体験の進化 — เหตุผลที่เลือกการเพนต์ผ้าสไตล์เคียว-ยูเซ็น',
    speakerNotes:
      'ทำไมปีนี้ถึงเพิ่มการเพนต์ผ้า? เพราะเดิมทีการสอนพับอย่างเดียวจบไวมากและผู้ร่วมงานไม่มีของกลับบ้าน ส่วนการมัดย้อม (Shibori) ใช้อุปกรณ์เยอะและจัดการน้ำยากในซุ้ม เราจึงเลือกการเพนต์ผ้าที่ได้แรงบันดาลใจจาก Kyo-Yuzen ของเกียวโตมาเสริมครับ/ค่ะ',
    render: () => `
      <div class="slide-header">
        <div class="slide-kicker">WHY PAINTING & KYO-YUZEN?</div>
        <h2 class="slide-title">ยกระดับกิจกรรม: จากการพับ สู่การสร้างลายผ้า</h2>
        <div class="slide-subtitle-jp">ทำไมต้อง "เพนต์ผ้าสไตล์เคียว-ยูเซ็น" แทนการพับเพียงอย่างเดียวหรือมัดย้อม</div>
      </div>

      <div class="grid-3">
        <div class="washi-card hinoki-accent">
          <div class="card-illus">
            <!-- Illustration 1: Folding only (Quick & Empty-handed) -->
            <svg viewBox="0 0 240 84" width="220" height="78" aria-label="Folding Only Illustration">
              <circle cx="62" cy="42" r="24" fill="#FFFFFF" stroke="#7F4C49" stroke-width="2"/>
              <path d="M62 42 V26 M62 42 L73 48" stroke="#9E332E" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M102 42 H130" stroke="#7F4C49" stroke-width="2" stroke-dasharray="4 3"/>
              <path d="M126 37 L133 42 L126 47" fill="none" stroke="#7F4C49" stroke-width="2"/>
              <rect x="148" y="22" width="46" height="40" rx="4" fill="#7B2824" opacity="0.18" stroke="#7B2824" stroke-width="1.6" stroke-dasharray="4 3"/>
              <path d="M158 52 L184 32 M158 32 L184 52" stroke="#7F4C49" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
          </div>
          <span class="step-number-pill muted">ปัญหาเดิม</span>
          <h3>สอนพับอย่างเดียวจบไว</h3>
          <ul class="bullet-list">
            <li>การสอนพับผ้าฟุโรชิกิใช้เวลาสั้น เพียงไม่กี่นาทีก็เสร็จ</li>
            <li>ผู้ร่วมงานได้เรียนรู้วิธีห่อ แต่<strong>ไม่มีของที่ระลึกติดมือกลับบ้าน</strong></li>
            <li>ความน่าจดจำของซุ้มจึงมีข้อจำกัด</li>
          </ul>
        </div>

        <div class="washi-card hinoki-accent">
          <div class="card-illus">
            <!-- Illustration 2: Shibori Dyeing (Buckets & Water mess) -->
            <svg viewBox="0 0 240 84" width="220" height="78" aria-label="Shibori Mess Illustration">
              <path d="M52 28 H96 L90 64 H58 Z" fill="#7B2824" opacity="0.85" stroke="#7B2824" stroke-width="2"/>
              <path d="M55 36 Q74 42 93 36" fill="none" stroke="#FFFFFF" stroke-width="1.5"/>
              <circle cx="116" cy="58" r="5" fill="#7B2824" opacity="0.35"/>
              <circle cx="128" cy="64" r="3.5" fill="#7B2824" opacity="0.35"/>
              <path d="M148 22 H194" stroke="#7F4C49" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M158 22 V52 L170 46 L182 52 V22" fill="#9E332E" opacity="0.25" stroke="#9E332E" stroke-width="1.6"/>
              <circle cx="196" cy="24" r="10" fill="#FFFFFF" stroke="#9E332E" stroke-width="2"/>
              <path d="M192 20 L200 28 M200 20 L192 28" stroke="#9E332E" stroke-width="2"/>
            </svg>
          </div>
          <span class="step-number-pill muted">ทางเลือกที่ตัดออก</span>
          <h3>ทำไมไม่เลือกมัดย้อม (Shibori)?</h3>
          <ul class="bullet-list">
            <li>ต้องใช้อุปกรณ์เยอะ (ถังย้อม, ถุงมือ, ราวตาก)</li>
            <li>ต้องการพื้นที่กว้างขวางในการทำงาน</li>
            <li><strong>จัดการน้ำย้อมและน้ำล้างได้ยาก</strong> ไม่เหมาะกับขนาดซุ้มในงาน</li>
          </ul>
        </div>

        <div class="washi-card highlight-box">
          <div class="card-illus">
            <!-- Illustration 3: Kyo-Yuzen Painting (Clean table + flower stencil) -->
            <svg viewBox="0 0 240 84" width="220" height="78" aria-label="Kyo-Yuzen Painting Illustration">
              <rect x="48" y="16" width="54" height="54" rx="4" fill="#FFFFFF" stroke="#D68984" stroke-width="2"/>
              <circle cx="75" cy="43" r="6" fill="#D68984"/>
              <circle cx="75" cy="30" r="6" fill="#9E332E" opacity="0.85"/>
              <circle cx="87" cy="39" r="6" fill="#9E332E" opacity="0.85"/>
              <circle cx="82" cy="53" r="6" fill="#9E332E" opacity="0.85"/>
              <circle cx="68" cy="53" r="6" fill="#9E332E" opacity="0.85"/>
              <circle cx="63" cy="39" r="6" fill="#9E332E" opacity="0.85"/>
              <path d="M126 60 L166 20 L172 26 L132 66 Z" fill="#D68984"/>
              <path d="M120 66 L126 60 L132 66 L122 70 Z" fill="#9E332E"/>
              <circle cx="186" cy="50" r="14" fill="none" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="3 3"/>
              <circle cx="186" cy="50" r="5" fill="#D68984"/>
            </svg>
          </div>
          <span class="step-number-pill">ทางออกที่ลงตัว</span>
          <h3>เพนต์ผ้าสไตล์ Kyo-Yuzen</h3>
          <ul class="bullet-list">
            <li>ได้แรงบันดาลใจจาก <strong>เคียว-ยูเซ็น (京友禅)</strong> ศิลปะการย้อมและวาดลวดลายบนผ้ากิโมโนของเกียวโต</li>
            <li>โต๊ะเดียวจบ สะอาด คุมพื้นที่ง่าย</li>
            <li>ผู้ร่วมงานได้ลงมือสร้างสรรค์และนำผ้ากลับบ้านได้จริง</li>
          </ul>
        </div>
      </div>

      <div class="pattern-shippou" aria-hidden="true" style="height: 7px; margin: 10px 0 8px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--border-washi);"></div>

      <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
        ${ICONS.bulb}
        <span><strong>สรุปแนวคิด:</strong> เปลี่ยนจาก "ซุ้มสาธิต" เป็น "ซุ้มเวิร์กชอปสร้างสรรค์" ที่ทั้งสนุก ใช้เวลาพอดี และได้ของที่ระลึกที่มีชิ้นเดียวในโลก</span>
      </div>
    `
  },
  {
    id: 4,
    section: 'Activity Flow',
    shortTitle: '4. รูปแบบกิจกรรม',
    kicker: 'ACTIVITY FLOW',
    title: '2 กิจกรรมหลักภายในซุ้ม',
    jpSubtitle: 'ブース内の2つのメイン体験 — ออกแบบลายด้วยตัวเอง แล้วทดลองห่อจริง',
    speakerNotes:
      'ภายในซุ้มจะแบ่งเป็น 2 กิจกรรมหลักต่อเนื่องกัน: ขั้นที่ 1 คือ Workshop เพนต์ผ้าขนาด 50x50 ซม. ลายไทย–ญี่ปุ่นด้วยสีเพนต์ผ้า ปากกา หรือสเตนซิล และขั้นที่ 2 คือสอนห่อผ้าฟุโรชิกิพื้นฐาน ซึ่งสามารถใช้ผ้าที่เพนต์เองหรือผ้าตัวอย่างมาลองห่อได้ทันทีครับ/ค่ะ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 16px;">
        <div class="slide-kicker">ACTIVITY FLOW</div>
        <h2 class="slide-title">2 กิจกรรมหลักภายในซุ้ม</h2>
        <div class="slide-subtitle-jp">เชื่อมโยงการสร้างสรรค์ลวดลายเข้ากับการใช้งานจริง</div>
      </div>

      <div class="grid-2">
        <div class="washi-card akane-accent" style="padding: 20px 22px;">
          <div class="card-illus" style="height: 86px;">
            <!-- Activity 1: 50x50cm Cloth Painting + Stencil -->
            <svg viewBox="0 0 320 82" width="300" height="76" aria-label="Painting Workshop Illustration">
              <rect x="28" y="12" width="58" height="58" rx="4" fill="#FFFFFF" stroke="#9E332E" stroke-width="2"/>
              <text x="57" y="45" text-anchor="middle" fill="#7B2824" font-size="11" font-weight="800">50×50</text>
              <path d="M98 41 H122" stroke="#7F4C49" stroke-width="2" stroke-dasharray="4 3"/>
              <rect x="132" y="16" width="52" height="50" rx="6" fill="#F5F4F2" stroke="#7B2824" stroke-width="1.6"/>
              <path d="M158 24 L165 36 L178 41 L165 46 L158 58 L151 46 L138 41 L151 36 Z" fill="#9E332E" opacity="0.85"/>
              <path d="M196 41 H220" stroke="#7F4C49" stroke-width="2" stroke-dasharray="4 3"/>
              <rect x="232" y="22" width="16" height="38" rx="3" fill="#7B2824"/>
              <rect x="254" y="22" width="16" height="38" rx="3" fill="#9E332E"/>
              <rect x="276" y="22" width="16" height="38" rx="3" fill="#D68984"/>
            </svg>
          </div>
          <span class="step-number-pill">กิจกรรมที่ 1 • Workshop</span>
          <h3>เพนต์ผ้าลายไทย–ญี่ปุ่น (สไตล์ Kyo-Yuzen)</h3>
          <p style="margin-bottom: 10px; font-size: 14.5px;">
            ผู้ร่วมงานออกแบบและลงสีบนผ้าฝ้ายขนาด <strong>50 × 50 ซม.</strong> ด้วยตนเอง เพื่อนำกลับไปเป็นของที่ระลึกสุดพิเศษ
          </p>
          <ul class="bullet-list" style="gap: 7px;">
            <li style="font-size: 14px;"><strong>อุปกรณ์:</strong> สีเพนต์ผ้า ปากกาเพนต์ผ้าสำหรับตัดเส้น และแผ่นสเตนซิลลวดลายไทย–ญี่ปุ่น</li>
            <li style="font-size: 14px;"><strong>ความง่าย:</strong> มีลายไกด์และสเตนซิลให้เลือก แม้ไม่ถนัดวาดรูปก็ทำออกมาสวยได้</li>
          </ul>
        </div>

        <div class="washi-card indigo-accent" style="padding: 20px 22px;">
          <div class="card-illus" style="height: 86px;">
            <!-- Activity 2: 3 Furoshiki Wrap Styles (Bento, Bottle, Bag) -->
            <svg viewBox="0 0 320 82" width="300" height="76" aria-label="Furoshiki Wrapping Styles">
              <!-- Bento Box Wrap -->
              <g transform="translate(24, 14)">
                <rect x="8" y="20" width="54" height="30" rx="5" fill="#7B2824"/>
                <path d="M35 20 C22 6, 12 12, 24 22 Z" fill="#9E332E"/>
                <path d="M35 20 C48 6, 58 12, 46 22 Z" fill="#9E332E"/>
                <text x="35" y="64" text-anchor="middle" fill="#7F4C49" font-size="10" font-weight="700">ห่อกล่องเบนโตะ</text>
              </g>
              <!-- Bottle Wrap -->
              <g transform="translate(128, 10)">
                <rect x="22" y="22" width="26" height="32" rx="6" fill="#9E332E"/>
                <path d="M27 22 L30 10 H40 L43 22 Z" fill="#7B2824"/>
                <circle cx="35" cy="10" r="4" fill="#D68984"/>
                <text x="35" y="68" text-anchor="middle" fill="#7F4C49" font-size="10" font-weight="700">ห่อขวดน้ำ</text>
              </g>
              <!-- Bag Wrap -->
              <g transform="translate(226, 12)">
                <path d="M16 26 Q16 54 36 54 Q56 54 56 26 Z" fill="#5C1D1A"/>
                <path d="M24 26 C24 10, 48 10, 48 26" fill="none" stroke="#7B2824" stroke-width="4" stroke-linecap="round"/>
                <text x="36" y="66" text-anchor="middle" fill="#7F4C49" font-size="10" font-weight="700">ทำกระเป๋าผ้า</text>
              </g>
            </svg>
          </div>
          <span class="step-number-pill indigo">กิจกรรมที่ 2 • Wrapping</span>
          <h3>สอนการห่อผ้าฟุโรชิกิ (Furoshiki Wrapping)</h3>
          <p style="margin-bottom: 10px; font-size: 14.5px;">
            สอนวิธีห่อของแบบพื้นฐานที่ทำตามได้ง่ายเหมือนทุกปี (เช่น ห่อกล่องเบนโตะ ห่อขวดน้ำ หรือทำกระเป๋าผ้า)
          </p>
          <ul class="bullet-list" style="gap: 7px;">
            <li style="font-size: 14px;"><strong>เข้าถึงง่าย:</strong> เปิดให้ผู้สนใจเข้ามาลองฝึกห่อได้ทันที (5–10 นาที/รอบ)</li>
            <li style="font-size: 14px;"><strong>ต่อยอดทันที:</strong> นำผ้าที่เพนต์เสร็จแล้วหรือผ้าตัวอย่างมาทดลองห่อจริงได้เลย</li>
          </ul>
        </div>
      </div>

      <div class="pattern-seigaiha" aria-hidden="true" style="height: 7px; margin: 10px 0 8px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--border-washi);"></div>

      <div class="flow-strip" style="margin-top: 0;">
        <div class="flow-step-chip pattern-asanoha"><span class="flow-step-num">1</span><span>ชมนิทรรศการธีม Sento</span></div>
        <div class="flow-step-chip pattern-asanoha"><span class="flow-step-num">2</span><span>เลือกลาย &amp; เพนต์ผ้า 50×50 ซม.</span></div>
        <div class="flow-step-chip pattern-asanoha"><span class="flow-step-num">3</span><span>ทดลองห่อฟุโรชิกิ</span></div>
        <div class="flow-step-chip pattern-asanoha"><span class="flow-step-num" style="background:var(--akane);">4</span><span>รับผ้ากลับบ้านเป็นของที่ระลึก</span></div>
      </div>
    `
  },
  {
    id: 5,
    section: 'Budget Part 1',
    shortTitle: '5. งบผ้าและสี',
    kicker: 'ESTIMATED COST — PART 1',
    title: 'ประมาณการต้นทุน: ผ้าและอุปกรณ์ลงสี',
    jpSubtitle: '材料費の見積もり（生地・布用絵具）',
    speakerNotes:
      'มาดูประมาณการต้นทุนส่วนแรกกันครับ/ค่ะ ผ้าฝ้ายหน้ากว้าง ~110 ซม. ราคา 35–100 บาท/เมตร สามารถตัดขนาด 50x50 ซม. ได้ 4 ผืน เฉลี่ยตกผืนละ ~9–25 บาท ส่วนสีเพนต์ผ้ามีทั้งแบบขวดเดี่ยว (65–115 บาท) และแบบเซ็ตกล่อง 6 สี หรือ 12 สีครับ/ค่ะ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 16px;">
        <div class="slide-kicker">ESTIMATED COST — PART 1</div>
        <h2 class="slide-title">ประมาณการต้นทุน: ผ้าและอุปกรณ์ลงสี</h2>
        <div class="slide-subtitle-jp">ผ้าฝ้ายขนาดใช้งาน 50 × 50 ซม. และสีเพนต์ผ้าสำหรับ Workshop</div>
      </div>

      <div class="budget-split">
        <table class="musubi-table">
          <thead>
            <tr>
              <th style="width: 32%;">รายการวัสดุ</th>
              <th style="width: 28%;">ราคาประมาณการ</th>
              <th>รายละเอียดการใช้งาน</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>ผ้าฝ้าย (50 × 50 ซม.)</strong></td>
              <td><span class="price-tag">35 – 100 บ./เมตร</span></td>
              <td>หน้ากว้าง ~110 ซม. <strong>ตัดได้ 4 ผืน/เมตร</strong> (เฉลี่ย ~9–25 บ./ผืน)</td>
            </tr>
            <tr>
              <td><strong>สีเพนต์ผ้า (ขวดเดี่ยว)</strong><br/><span style="font-size:12.5px; color:var(--sumi-muted);">60 – 75 มล.</span></td>
              <td><span class="price-tag">65 – 115 บ./ขวด</span></td>
              <td>เหมาะสำหรับสีหลักที่ใช้เยอะ (คราม, แดงชาด, ขาว, ทอง)</td>
            </tr>
            <tr>
              <td><strong>สีเพนต์ผ้า (เซ็ต 6 สี)</strong><br/><span style="font-size:12.5px; color:var(--sumi-muted);">ขวดละ 20 มล.</span></td>
              <td><span class="price-tag">175 – 180 บ./กล่อง</span></td>
              <td>ได้สีหลากหลายในชุดเดียว สะดวกจัดแบ่งประจำโต๊ะ</td>
            </tr>
            <tr>
              <td><strong>สีเพนต์ผ้า (เซ็ต 12 สี)</strong><br/><span style="font-size:12.5px; color:var(--sumi-muted);">หลอดละ 12 มล.</span></td>
              <td><span class="price-tag">130 – 270 บ./กล่อง</span></td>
              <td>เพิ่มเฉดสีให้ผู้ร่วมงานเลือกผสมและระบายรายละเอียด</td>
            </tr>
          </tbody>
        </table>

        <div class="diagram-card pattern-asanoha">
          <div class="diagram-card-title">แผนผังตัดผ้า 1 เมตร (หน้ากว้าง ~110 ซม.)</div>
          <svg viewBox="0 0 220 210" width="205" height="196" aria-label="Cloth Cutting Diagram">
            <rect x="18" y="14" width="184" height="164" rx="6" fill="#F5F4F2" stroke="#7F4C49" stroke-width="2" stroke-dasharray="5 3"/>
            <rect x="26" y="22" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.8"/>
            <text x="66" y="55" text-anchor="middle" fill="#7B2824" font-size="11" font-weight="800">ผืนที่ 1</text>
            <text x="66" y="70" text-anchor="middle" fill="#7F4C49" font-size="9.5">50 × 50 ซม.</text>

            <rect x="114" y="22" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.8"/>
            <text x="154" y="55" text-anchor="middle" fill="#7B2824" font-size="11" font-weight="800">ผืนที่ 2</text>
            <text x="154" y="70" text-anchor="middle" fill="#7F4C49" font-size="9.5">50 × 50 ซม.</text>

            <rect x="26" y="100" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#9E332E" stroke-width="1.8"/>
            <text x="66" y="133" text-anchor="middle" fill="#9E332E" font-size="11" font-weight="800">ผืนที่ 3</text>
            <text x="66" y="148" text-anchor="middle" fill="#7F4C49" font-size="9.5">50 × 50 ซม.</text>

            <rect x="114" y="100" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#9E332E" stroke-width="1.8"/>
            <text x="154" y="133" text-anchor="middle" fill="#9E332E" font-size="11" font-weight="800">ผืนที่ 4</text>
            <text x="154" y="148" text-anchor="middle" fill="#7F4C49" font-size="9.5">50 × 50 ซม.</text>

            <text x="110" y="198" text-anchor="middle" fill="#7B2824" font-size="11.5" font-weight="800">ตัดได้ 4 ผืน/เมตร (~9–25 บ./ผืน)</text>
          </svg>
        </div>
      </div>

      <div class="note-banner pattern-shippou" style="margin-top: 12px;">
        ${ICONS.pin}
        <span><strong>ข้อดีด้านต้นทุนผ้า:</strong> ผ้า 1 เมตร ตัดเป็นผ้าฟุโรชิกิขนาดพกพา (50×50 ซม.) ได้ถึง 4 ผืน ทำให้ต้นทุนต่อหัวต่ำมาก</span>
      </div>
    `
  },
  {
    id: 6,
    section: 'Budget Part 2',
    shortTitle: '6. ปากกาและสเตนซิล',
    kicker: 'ESTIMATED COST — PART 2',
    title: 'ประมาณการต้นทุน: ปากกาเพนต์ผ้าและสเตนซิล',
    jpSubtitle: '材料費の見積もり（布用ペン・ステンシル）',
    speakerNotes:
      'ส่วนที่สองคือปากกาเพนต์ผ้าสำหรับตัดเส้นหรือเขียนชื่อ มีทั้ง Sakura Pen-Touch / Artline (48–75 บาท) และทางเลือกประหยัดอย่าง Monami (25–35 บาท) รวมถึงแผ่นสเตนซิลที่เลือกได้ทั้งแผ่นใส PP ราคาประหยัด หรือแผ่นอะซิเตทหนา 400 ไมครอนที่ใช้ซ้ำได้หลายสิบรอบครับ/ค่ะ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 16px;">
        <div class="slide-kicker">ESTIMATED COST — PART 2</div>
        <h2 class="slide-title">ประมาณการต้นทุน: ปากกาเพนต์ผ้าและสเตนซิล</h2>
        <div class="slide-subtitle-jp">อุปกรณ์ตัดเส้น เขียนชื่อ และแม่พิมพ์ลวดลาย (มีหรือไม่มีก็ได้)</div>
      </div>

      <div class="grid-2">
        <div class="washi-card indigo-accent" style="padding: 20px 22px;">
          <div class="card-illus" style="height: 80px;">
            <!-- Fabric Pen Illustration -->
            <svg viewBox="0 0 280 74" width="260" height="70" aria-label="Fabric Markers Illustration">
              <g transform="translate(26, 16)">
                <rect x="0" y="6" width="110" height="16" rx="4" fill="#7B2824"/>
                <rect x="110" y="9" width="18" height="10" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.5"/>
                <polygon points="128,11 140,14 128,17" fill="#7B2824"/>
                <path d="M148 14 Q175 4 205 14 T235 14" fill="none" stroke="#7B2824" stroke-width="2.2" stroke-linecap="round"/>
              </g>
              <g transform="translate(26, 40)">
                <rect x="0" y="6" width="110" height="16" rx="4" fill="#9E332E"/>
                <rect x="110" y="9" width="18" height="10" fill="#FFFFFF" stroke="#9E332E" stroke-width="1.5"/>
                <polygon points="128,11 140,14 128,17" fill="#9E332E"/>
                <path d="M148 14 Q175 24 205 14 T235 14" fill="none" stroke="#9E332E" stroke-width="2.2" stroke-linecap="round"/>
              </g>
            </svg>
          </div>
          <h3>ปากกาเพนต์ผ้า (ตัดเส้น / เขียนชื่อ)</h3>
          <ul class="bullet-list" style="margin-top: 8px; gap: 8px;">
            <li>
              <strong>Sakura Pen-Touch / Artline (หัว 1.0–2.0 มม.):</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">48 – 75 บาท / ด้าม</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">แนะนำสีดำและน้ำเงินอย่างละ 3–4 ด้าม (เส้นคมชัด ติดทนนาน)</span>
            </li>
            <li>
              <strong>Monami Fabric Marker (ทางเลือกประหยัด):</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">25 – 35 บาท / ด้าม</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">ช่วยลดงบประมาณได้เกือบครึ่ง เหมาะสำหรับใช้จำนวนหลายด้าม</span>
            </li>
          </ul>
        </div>

        <div class="washi-card akane-accent" style="padding: 20px 22px;">
          <div class="card-illus" style="height: 80px;">
            <!-- Stencil Sheet Illustration -->
            <svg viewBox="0 0 280 74" width="260" height="70" aria-label="Stencil Sheet Illustration">
              <rect x="34" y="10" width="94" height="54" rx="5" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.8"/>
              <path d="M81 18 L89 31 L103 37 L89 43 L81 56 L73 43 L59 37 L73 31 Z" fill="none" stroke="#9E332E" stroke-width="1.8" stroke-dasharray="3 2"/>
              <rect x="150" y="10" width="94" height="54" rx="5" fill="#FFFFFF" stroke="#7F4C49" stroke-width="1.8"/>
              <circle cx="197" cy="37" r="15" fill="none" stroke="#7B2824" stroke-width="1.6" stroke-dasharray="3 2"/>
              <circle cx="197" cy="37" r="6" fill="#9E332E" opacity="0.8"/>
            </svg>
          </div>
          <h3>แผ่นทำสเตนซิล (Stencil — ทางเลือกเสริม)</h3>
          <ul class="bullet-list" style="margin-top: 8px; gap: 8px;">
            <li>
              <strong>แผ่นใส PP / ปกสันรูด (140–200 ไมครอน):</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">ปลีก 10–15 บาท / แผ่น (A4)</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">ซื้อยกแพ็ค 50–100 แผ่น ราคา 120–200 บาท (ตก <strong>2–4 บ./แผ่น</strong>)</span>
            </li>
            <li>
              <strong>แผ่นอะซิเตทใสหนาพิเศษ (400 ไมครอน):</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">15 – 36 บาท / แผ่น</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">ทนทาน ล้างทำความสะอาดและใช้ซ้ำได้หลายสิบรอบ</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="pattern-shippou" aria-hidden="true" style="height: 7px; margin: 10px 0 8px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--border-washi);"></div>

      <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
        ${ICONS.brush}
        <span><strong>อุปกรณ์ประกอบเล็กน้อยที่ควรเผื่องบ:</strong> พู่กัน จานสี แก้วน้ำล้างพู่กัน และกระดาษแข็ง/ฟิวเจอร์บอร์ดสำหรับรองใต้ผ้าไม่ให้สีซึมเลอะโต๊ะ</span>
      </div>
    `
  },
  {
    id: 7,
    section: 'Cost Recovery',
    shortTitle: '7. คำนวณงบประมาณ',
    kicker: 'COST RECOVERY & BUDGET SIMULATOR',
    title: 'การคำนวณงบประมาณ & ค่าเข้าร่วมกิจกรรม',
    jpSubtitle: '参加費の設定と予算シミュレーション — ทดลองกรอกข้อมูลสมมุติเพื่อคำนวณต้นทุนจริง',
    speakerNotes:
      'สำหรับการบริหารค่าใช้จ่าย กิจกรรมสอนห่อผ้ายังคงเข้าร่วมฟรีเหมือนทุกปีครับ/ค่ะ ส่วน Workshop เพนต์ผ้าจะเก็บค่าวัสดุเล็กน้อยต่อผืน หน้านี้สามารถกรอกจำนวนผู้เข้าร่วม ราคาผ้า ค่าอุปกรณ์ และค่าเข้าร่วมสมมุติเพื่อดูต้นทุนต่อผืนและยอดคงเหลือสุทธิได้ทันทีครับ/ค่ะ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 12px;">
        <div class="slide-kicker">COST RECOVERY & BUDGET SIMULATOR</div>
        <h2 class="slide-title">การคำนวณงบประมาณ &amp; ค่าเข้าร่วมกิจกรรม</h2>
        <div class="slide-subtitle-jp">สอนห่อผ้าเข้าร่วมฟรีเหมือนทุกปี • ทดลองกรอกข้อมูลสมมุติสำหรับ Workshop เพนต์ผ้า</div>
      </div>

      <div class="calc-grid">
        <div class="washi-card indigo-accent" style="padding: 18px 20px;">
          <span class="step-number-pill indigo">กรอกข้อมูลสมมุติ (ปรับค่าได้)</span>
          <div class="calc-form-row">
            <label for="calcQty">จำนวนเป้าหมายผู้เพนต์ผ้า (ผืน)</label>
            <input type="number" id="calcQty" class="calc-input" value="60" min="1" step="5" oninput="window.recalcBudget()" />
          </div>
          <div class="calc-form-row">
            <label for="calcClothPrice">ราคาผ้าฝ้าย (บาท / เมตร — ตัดได้ 4 ผืน)</label>
            <input type="number" id="calcClothPrice" class="calc-input" value="60" min="0" step="5" oninput="window.recalcBudget()" />
          </div>
          <div class="calc-form-row">
            <label for="calcSupplyCost">ค่าสีเพนต์ + ปากกา + สเตนซิลรวม (บาท)</label>
            <input type="number" id="calcSupplyCost" class="calc-input" value="950" min="0" step="50" oninput="window.recalcBudget()" />
          </div>
          <div class="calc-form-row">
            <label for="calcFee">เก็บค่าวัสดุ Workshop (บาท / ผืน)</label>
            <input type="number" id="calcFee" class="calc-input" value="49" min="0" step="5" oninput="window.recalcBudget()" />
          </div>
          <div class="calc-preset-row">
            <span style="font-size:12px; font-weight:700; color:var(--sumi-muted);">ทดลองจำนวน:</span>
            <button type="button" class="calc-preset-btn" onclick="window.setBudgetQty(50)">50 ผืน</button>
            <button type="button" class="calc-preset-btn" onclick="window.setBudgetQty(80)">80 ผืน</button>
            <button type="button" class="calc-preset-btn" onclick="window.setBudgetQty(100)">100 ผืน</button>
          </div>
        </div>

        <div class="washi-card akane-accent" style="padding: 18px 20px; display:flex; flex-direction:column; justify-content:space-between;">
          <div>
            <span class="step-number-pill">ผลลัพธ์การคำนวณอัตโนมัติ</span>
            <div class="calc-stat-grid">
              <div class="calc-stat-box pattern-asanoha">
                <div class="calc-stat-label">ผ้าฝ้ายที่ต้องซื้อ</div>
                <div class="calc-stat-val" id="resMeters">15 เมตร</div>
                <div class="calc-stat-sub" id="resClothCost">ค่าผ้า 900 บาท</div>
              </div>
              <div class="calc-stat-box pattern-asanoha">
                <div class="calc-stat-label">ต้นทุนรวมทั้งหมด</div>
                <div class="calc-stat-val" id="resTotalCost">1,850 บ.</div>
                <div class="calc-stat-sub" id="resUnitCost">เฉลี่ย ~30.8 บ./ผืน</div>
              </div>
              <div class="calc-stat-box pattern-asanoha">
                <div class="calc-stat-label">รายรับค่าวัสดุ</div>
                <div class="calc-stat-val" id="resRevenue">2,940 บ.</div>
                <div class="calc-stat-sub" id="resBreakEven">จุดคุ้มทุน ~38 ผืน</div>
              </div>
              <div class="calc-stat-box pattern-asanoha">
                <div class="calc-stat-label">สอนห่อผ้าฟุโรชิกิ</div>
                <div class="calc-stat-val" style="color:var(--akane);">ฟรี 0 บ.</div>
                <div class="calc-stat-sub">ใช้ผ้าตัวอย่างของซุ้ม</div>
              </div>
            </div>
          </div>

          <div class="calc-net-box" id="resNetBox">
            <div>
              <div style="font-size:12px; opacity:0.85;">ยอดคงเหลือสุทธิ (รายรับ - ต้นทุนรวม)</div>
              <div style="font-size:13px; font-weight:700;" id="resNetStatus">งบสมดุล / มีส่วนต่างช่วยซุ้ม</div>
            </div>
            <div style="font-size:24px; font-weight:900;" id="resNetVal">+1,090 บ.</div>
          </div>
        </div>
      </div>

      <div class="note-banner pattern-shippou" style="margin-top: 12px;">
        ${ICONS.bulb}
        <span><strong>หมายเหตุ:</strong> ตัวเลขนี้เป็นแบบจำลองสำหรับประชุมวางแผน สามารถปรับค่าได้ทันทีตามราคาผ้าและงบประมาณที่ได้รับจริง</span>
      </div>
    `
  },
  {
    id: 8,
    section: 'Zero-Cost Alternative',
    shortTitle: '8. ทางเลือกงบ 0 บาท',
    kicker: 'ZERO-COST DIGITAL ALTERNATIVE',
    title: 'แนวทางเสริม (งบ 0 บาท): เว็บออกแบบผ้าฟุโรชิกิ',
    jpSubtitle: 'デジタル体験（予算0円）— ออกแบบลายไทย–ญี่ปุ่นออนไลน์ ดาวน์โหลดและแชร์ได้ทันที',
    speakerNotes:
      'กรณีที่งบประมาณจำกัด หรืออยากเพิ่มความน่าสนใจ เรายังมีทางเลือกเสริมงบ 0 บาท คือพัฒนาเว็บแอปขนาดเล็กให้ผู้ร่วมงานเลือกสีและจัดวางลายไทย–ญี่ปุ่นบนหน้าจอได้ฟรี ดาวน์โหลดรูปหรือแชร์โปรโมตงาน Nihonsai 29 ได้ หรือใช้เป็นโซนลองออกแบบก่อนลงมือเพนต์จริงครับ/ค่ะ',
    render: () => `
      <div class="slide-header">
        <div class="slide-kicker">ZERO-COST DIGITAL ALTERNATIVE</div>
        <h2 class="slide-title">แนวทางเสริม (งบ 0 บาท): เว็บออกแบบผ้าฟุโรชิกิ</h2>
        <div class="slide-subtitle-jp">ประยุกต์ใช้ได้ทั้งเป็นกิจกรรมหลักกรณีงบจำกัด หรือโซนทดลองลายก่อนเพนต์จริง</div>
      </div>

      <div class="grid-2" style="align-items: center;">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="washi-card indigo-accent">
            <h3 style="display:flex; align-items:center; gap:8px;">${ICONS.laptop} แนวคิด: Mini Web App ออกแบบผ้า</h3>
            <p>
              พัฒนาเว็บแอปขนาดเล็กให้ผู้มาร่วมงานลอง <strong>เลือกคู่สีและจัดวางลวดลายผ้าไทย–ญี่ปุ่น</strong> บนหน้าจอแท็บเล็ตหรือมือถือของตัวเองได้ฟรี
            </p>
          </div>

          <div class="washi-card akane-accent">
            <h3 style="display:flex; align-items:center; gap:8px;">${ICONS.cloth} จุดเด่นและการประยุกต์ใช้</h3>
            <ul class="bullet-list">
              <li><strong>งบประมาณ 0 บาท:</strong> ไม่เสียค่าวัสดุสิ้นเปลือง (ผ้า/สี)</li>
              <li><strong>ช่วยโปรโมตงาน:</strong> ดาวน์โหลดภาพลงเครื่อง หรือแชร์ลงโซเชียลติดแฮชแท็กงาน <strong>Nihonsai CMRU 29</strong></li>
              <li><strong>ยืดหยุ่นสูง:</strong> ใช้เป็นกิจกรรมหลักหากงบจำกัด หรือใช้ควบคู่เป็นโซน <em>"ลองจัดวางลาย"</em> ก่อนลงมือเพนต์ผ้าจริง</li>
            </ul>
          </div>
        </div>

        <div class="webapp-mockup pattern-seigaiha" style="gap: 10px;">
          <div style="font-size: 13px; font-weight: 800; color: var(--indigo); display:flex; align-items:center; gap:6px;">
            ${ICONS.brush} ตัวอย่าง Interactive Preview (คลิกเปลี่ยนสีและลายผ้าได้)
          </div>
          <svg id="miniFuroPreview" viewBox="0 0 220 220" width="194" height="194" style="border-radius: 12px; border: 2px solid var(--border-washi); box-shadow: 0 6px 18px rgba(92, 29, 26, 0.14);">
            <rect id="miniFuroBg" width="220" height="220" fill="#7B2824" data-pattern="none"/>
            <rect id="miniFuroPattern" width="220" height="220" fill="none" pointer-events="none"/>
            <circle cx="110" cy="110" r="68" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 4"/>
            <circle cx="110" cy="110" r="46" fill="none" stroke="#D68984" stroke-width="2"/>
            <path d="M110 38 L128 92 L182 110 L128 128 L110 182 L92 128 L38 110 L92 92 Z" fill="none" stroke="#FFFFFF" stroke-width="2"/>
            <circle cx="110" cy="110" r="14" fill="#9E332E" stroke="#FFFFFF" stroke-width="2"/>
            <text x="110" y="206" text-anchor="middle" fill="#FFFFFF" font-size="10" font-weight="700" opacity="0.85">NIHONSAI CMRU 29</text>
          </svg>
          <div class="swatch-row">
            <span style="font-size: 12px; font-weight: 700; color: var(--sumi-muted);">เลือกสีพื้นผ้า:</span>
            <button type="button" class="swatch-btn active" style="background:#7B2824" onclick="window.setMiniSwatch('#7B2824', this)" title="Ai Indigo"></button>
            <button type="button" class="swatch-btn" style="background:#9E332E" onclick="window.setMiniSwatch('#9E332E', this)" title="Akane Red"></button>
            <button type="button" class="swatch-btn" style="background:#5C1D1A" onclick="window.setMiniSwatch('#5C1D1A', this)" title="Matcha Pine"></button>
            <button type="button" class="swatch-btn" style="background:#7A5438" onclick="window.setMiniSwatch('#7A5438', this)" title="Hinoki Brown"></button>
          </div>
          <div class="calc-preset-row" style="margin-top: 0; justify-content: center; gap: 6px;">
            <span style="font-size: 12px; font-weight: 700; color: var(--sumi-muted);">ลายผ้าญี่ปุ่น:</span>
            <button type="button" class="calc-preset-btn pattern-toggle-btn active" data-pattern="none" onclick="window.setMiniPattern('none')">เรียบ</button>
            <button type="button" class="calc-preset-btn pattern-toggle-btn" data-pattern="seigaiha" onclick="window.setMiniPattern('seigaiha')">ลายคลื่น</button>
            <button type="button" class="calc-preset-btn pattern-toggle-btn" data-pattern="asanoha" onclick="window.setMiniPattern('asanoha')">ลายใบกัญชง</button>
            <button type="button" class="calc-preset-btn pattern-toggle-btn" data-pattern="shippou" onclick="window.setMiniPattern('shippou')">ลายวงกลม</button>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 9,
    section: 'Summary & Q&A',
    shortTitle: '9. สรุป & Q&A',
    kicker: 'SUMMARY & DISCUSSION',
    title: 'สรุปแนวทางฝ่ายฟุโรชิกิ & แลกเปลี่ยนความคิดเห็น',
    jpSubtitle: 'まとめと質疑応答 — 3 ประเด็นหลัก & เตรียมพร้อมคำถามในที่ประชุม',
    speakerNotes:
      'โดยสรุป แนวทางของฝ่ายฟุโรชิกิมี 3 ประเด็นหลักคือ 1) ธีมโรงอาบน้ำ Sento ผสมลายผ้าไทย–ญี่ปุ่น 2) กิจกรรมเพนต์ผ้า Kyo-Yuzen คู่กับการสอนห่อผ้า และ 3) ทางเลือกเว็บออกแบบงบ 0 บาทครับ/ค่ะ นอกจากนี้หากมีคำถามเรื่องสีแห้งช้า (15-30 นาที) เราเตรียมไดร์เป่าผมและซองใส่ผ้าไว้ให้ด้วยครับ/ค่ะ ขอเปิดรับฟังความคิดเห็นและข้อเสนอแนะจากทุกคนครับ/ค่ะ',
    render: () => `
      <div class="slide-header">
        <div class="slide-kicker">SUMMARY & DISCUSSION</div>
        <h2 class="slide-title">สรุปแนวทางฝ่ายฟุโรชิกิ &amp; แลกเปลี่ยนความคิดเห็น</h2>
        <div class="slide-subtitle-jp">ขอเชิญทีมงานร่วมโหวตและเสนอแนะเพิ่มเติมเรื่องรูปแบบกิจกรรมและงบประมาณ</div>
      </div>

      <div class="grid-3" style="margin-bottom: 10px;">
        <div class="washi-card indigo-accent">
          <div class="card-icon-badge">${ICONS.noren}</div>
          <h3>1. ธีมซุ้มมีเอกลักษณ์</h3>
          <p>จำลอง <strong>โรงอาบน้ำ Sento</strong> เล่าที่มาของฟุโรชิกิ ผสานลวดลายผ้า <strong>ไทย–ญี่ปุ่น</strong></p>
        </div>
        <div class="washi-card akane-accent">
          <div class="card-icon-badge">${ICONS.brush}</div>
          <h3>2. เพนต์ + ห่อผ้าครบจบ</h3>
          <p>เพิ่ม Workshop <strong>เพนต์ผ้า Kyo-Yuzen</strong> 50×50 ซม. คู่กับสอนห่อผ้าฟรีเหมือนทุกปี</p>
        </div>
        <div class="washi-card hinoki-accent">
          <div class="card-icon-badge">${ICONS.laptop}</div>
          <h3>3. ยืดหยุ่นตามงบ</h3>
          <p>มี <strong>เว็บออกแบบผ้างบ 0 บาท</strong> เป็นทางเลือกเสริมหรือใช้ลองลายก่อนเพนต์จริง</p>
        </div>
      </div>

      <div class="pattern-seigaiha" aria-hidden="true" style="height: 7px; margin: 0 0 10px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--border-washi);"></div>

      <div class="washi-card pattern-asanoha" style="background-color: var(--washi-warm);">
        <h3 style="margin-bottom: 10px; display:flex; align-items:center; gap:8px;">
          ${ICONS.chat} ประเด็นเตรียมพร้อม &amp; คำถามที่พบบ่อย (Q&amp;A)
        </h3>
        <div class="grid-2" style="gap: 16px;">
          <div style="font-size: 14.5px; line-height: 1.55;">
            <strong>1. เวลาการแห้งของสี (15–30 นาที):</strong><br/>
            เตรียม <strong>ไดร์เป่าผม</strong> ช่วยเป่าให้แห้งไวขึ้น และเตรียม <strong>ถุงกระดาษ/ซองใส</strong> ให้ผู้ร่วมงานนำผ้ากลับบ้านโดยไม่เลอะ หรือให้ลองห่อด้วยผ้าตัวอย่างของซุ้มก่อน
          </div>
          <div style="font-size: 14.5px; line-height: 1.55;">
            <strong>2. อุปกรณ์ประกอบเล็กน้อย:</strong><br/>
            เผื่องบสำหรับ <strong>พู่กัน จานสี แก้วน้ำล้างพู่กัน</strong> และ <strong>กระดาษแข็ง/ฟิวเจอร์บอร์ด</strong> สำหรับรองใต้ผ้าตอนเพนต์ไม่ให้สีซึมเลอะโต๊ะ
          </div>
        </div>
      </div>
    `
  }
];
