/**
 * Slide Data for Furoshiki x Kyo-Yuzen Presentation — Nihonsai CMRU ครั้งที่ 29
 * 11 Spacious Storytelling Slides with Motion SVG Scenes & Natural Thai Speaker Notes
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
    section: 'Story Intro',
    shortTitle: '1. Intro เล่าเรื่อง',
    kicker: 'OPENING MOTION STORY • NIHONSAI CMRU 29',
    title: 'Intro เล่าเรื่อง: จากโรงอาบน้ำ สู่ผ้าห่อฝีมือเรา',
    jpSubtitle: 'ものがたり (แอนิเมชันเปิดตัวก่อนเข้าสู่เนื้อหา)',
    speakerNotes:
      '[0-3 วิ] เปิดด้วยภาพจำลองหน้าโรงอาบน้ำญี่ปุ่นครับ เดิมทีคนญี่ปุ่นพกผ้าสี่เหลี่ยมผืนนี้เดินไปห่อเสื้อผ้าที่โรงอาบน้ำ Sento ทุกวัน [4-7 วิ] ปีนี้ฝ่ายฟุโรชิกิเลยอยากชวนคนร่วมงานมาต่อยอดผ้าผืนนี้ ด้วยการลงมือเพนต์ลายไทย-ญี่ปุ่นสไตล์เคียว-ยูเซ็นด้วยตัวเอง [8-11 วิ] เพนต์เสร็จแล้วก็ลองพับ ห่อ และผูกปมด้วยสองมือ เอากลับไปใช้ได้จริง [11 วิ+] พร้อมแล้วเดี๋ยวกดไปดูรายละเอียดแผนจัดซุ้มกันเลยครับ (กดปุ่มเล่น Intro ซ้ำบนมือถือได้ทุกเมื่อ)',
    render: () => `
      <div class="intro-shell">
        <div class="intro-cinema-frame pattern-asanoha">
          <svg viewBox="0 0 1120 460" aria-label="Animated Character Story Intro">
            <!-- Warm Sky & Editorial Paper Backdrop -->
            <rect width="1120" height="460" fill="#FAF8F5"/>
            <circle cx="870" cy="118" r="76" fill="#7B2824" opacity="0.09"/>
            <line x1="0" y1="382" x2="1120" y2="382" stroke="#D8CFC4" stroke-width="2"/>
            <rect x="0" y="382" width="1120" height="78" fill="#EFEAE3"/>

            <!-- ==================== ACT 1: WALKING TO SENTO ==================== -->
            <g class="intro-scene-1">
              <!-- Hanging Street Lantern -->
              <line x1="210" y1="0" x2="210" y2="76" stroke="#5C1D1A" stroke-width="3"/>
              <ellipse cx="210" cy="112" rx="30" ry="40" fill="#FFFFFF" stroke="#7B2824" stroke-width="3"/>
              <rect x="194" y="68" width="32" height="9" rx="2" fill="#5C1D1A"/>
              <rect x="194" y="148" width="32" height="9" rx="2" fill="#5C1D1A"/>
              <text x="210" y="122" text-anchor="middle" fill="#7B2824" font-family="Noto Serif JP, serif" font-size="26" font-weight="900">湯</text>

              <!-- Traditional Sento Bathhouse Entrance on Right -->
              <rect x="650" y="74" width="360" height="308" rx="4" fill="#F2ECE4" stroke="#5C1D1A" stroke-width="4"/>
              <polygon points="622,78 830,22 1038,78" fill="#5C1D1A"/>
              <line x1="636" y1="74" x2="1024" y2="74" stroke="#B89552" stroke-width="3"/>

              <!-- Warm Bathhouse Doorway & Steam -->
              <rect x="706" y="128" width="248" height="254" fill="#E6DDD3" stroke="#5C1D1A" stroke-width="3"/>
              <g fill="none" stroke="#B89552" stroke-width="3" stroke-linecap="round">
                <path class="sento-steam-1" d="M770 330 Q754 296 772 266 Q786 240 770 212"/>
                <path class="sento-steam-2" d="M830 336 Q846 300 828 268 Q812 240 830 208"/>
                <path class="sento-steam-3" d="M890 328 Q874 294 892 264 Q906 238 890 210"/>
              </g>

              <!-- Noren Curtain Rod & 3 Swaying Panels -->
              <rect x="692" y="132" width="276" height="9" rx="4" fill="#5C1D1A"/>
              <g class="sento-noren-1">
                <rect x="714" y="140" width="72" height="122" rx="2" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
              </g>
              <g class="sento-noren-2">
                <rect x="794" y="140" width="72" height="122" rx="2" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
                <circle cx="830" cy="198" r="24" fill="none" stroke="#FFFFFF" stroke-width="2"/>
                <text x="830" y="208" text-anchor="middle" fill="#FFFFFF" font-family="Noto Serif JP, serif" font-size="28" font-weight="800">ゆ</text>
              </g>
              <g class="sento-noren-3">
                <rect x="874" y="140" width="72" height="122" rx="2" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
              </g>

              <!-- Walking Yukata Character Carrying Furoshiki Bundle -->
              <g class="intro-walker-track">
                <g class="intro-walker-bob" transform="translate(220, 174)">
                  <!-- Ground Shadow -->
                  <ellipse cx="48" cy="210" rx="42" ry="8" fill="#5C1D1A" opacity="0.14"/>
                  <!-- Legs & Wooden Geta -->
                  <g class="intro-leg-l">
                    <rect x="30" y="156" width="14" height="40" rx="6" fill="#F2D2BD"/>
                    <rect x="24" y="194" width="30" height="8" rx="2" fill="#8C5B38"/>
                    <rect x="29" y="202" width="6" height="6" fill="#5C1D1A"/>
                    <rect x="43" y="202" width="6" height="6" fill="#5C1D1A"/>
                  </g>
                  <g class="intro-leg-r">
                    <rect x="52" y="156" width="14" height="40" rx="6" fill="#E8C2AA"/>
                    <rect x="48" y="194" width="30" height="8" rx="2" fill="#8C5B38"/>
                    <rect x="53" y="202" width="6" height="6" fill="#5C1D1A"/>
                    <rect x="67" y="202" width="6" height="6" fill="#5C1D1A"/>
                  </g>
                  <!-- Yukata Body -->
                  <path d="M22 68 Q48 58 74 68 L84 166 Q48 174 12 166 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.5"/>
                  <!-- Collar & Obi Sash -->
                  <path d="M36 66 L52 96 L64 66" fill="none" stroke="#7B2824" stroke-width="4" stroke-linecap="round"/>
                  <rect x="18" y="108" width="60" height="22" rx="3" fill="#7B2824"/>
                  <line x1="18" y1="119" x2="78" y2="119" stroke="#B89552" stroke-width="3"/>
                  <!-- Head & Hair -->
                  <circle cx="48" cy="36" r="26" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.4"/>
                  <path d="M22 34 C22 10, 74 10, 74 34 C66 22, 34 22, 22 34 Z" fill="#3B1A18"/>
                  <circle cx="28" cy="14" r="10" fill="#3B1A18"/>
                  <circle cx="28" cy="14" r="3.5" fill="#B89552"/>
                  <!-- Face (Facing Right) -->
                  <circle cx="56" cy="36" r="2.6" fill="#3B1A18"/>
                  <circle cx="65" cy="36" r="2.6" fill="#3B1A18"/>
                  <circle cx="52" cy="43" r="4" fill="#D68984" opacity="0.45"/>
                  <path d="M56 46 Q61 50 66 46" fill="none" stroke="#5C1D1A" stroke-width="2" stroke-linecap="round"/>
                  <!-- Swinging Arm Holding Crimson Furoshiki Bundle -->
                  <g class="intro-arm-carry">
                    <path d="M62 76 L96 112 L84 122 L54 90 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.4"/>
                    <circle cx="92" cy="118" r="8" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2"/>
                    <!-- Carried Furoshiki Bundle -->
                    <g transform="translate(76, 118)">
                      <path d="M18 10 C4 -4, -6 4, 4 14 Z" fill="#5C1D1A"/>
                      <path d="M18 10 C32 -4, 42 4, 32 14 Z" fill="#5C1D1A"/>
                      <path d="M-4 34 Q-4 10 18 8 Q40 10 40 34 Q38 56 18 58 Q-2 56 -4 34 Z" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
                      <path d="M4 38 Q18 48 32 38" fill="none" stroke="#F5E6C8" stroke-width="2" stroke-linecap="round"/>
                      <circle cx="18" cy="10" r="5" fill="#FFFFFF" stroke="#7B2824" stroke-width="2"/>
                    </g>
                  </g>
                </g>
              </g>
            </g>

            <!-- ==================== ACT 2: PAINTING KYO-YUZEN ==================== -->
            <g class="intro-scene-2">
              <!-- Soft Studio Wall Accent -->
              <rect x="86" y="42" width="136" height="190" rx="4" fill="#FFFFFF" stroke="#B89552" stroke-width="1.6"/>
              <text x="154" y="128" text-anchor="middle" fill="#7B2824" font-family="Noto Serif JP, serif" font-size="34" font-weight="900">京</text>
              <text x="154" y="176" text-anchor="middle" fill="#7B2824" font-family="Noto Serif JP, serif" font-size="34" font-weight="900">友</text>
              <text x="154" y="214" text-anchor="middle" fill="#7F4C49" font-size="12" font-weight="800">KYO-YUZEN</text>

              <!-- Character Standing & Leaning Happily Beside Table -->
              <g transform="translate(260, 88)">
                <path d="M24 92 Q66 78 108 92 L120 264 H12 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.6"/>
                <path d="M48 88 L68 128 L86 88" fill="none" stroke="#7B2824" stroke-width="4.5" stroke-linecap="round"/>
                <rect x="20" y="152" width="92" height="26" rx="3" fill="#7B2824"/>
                <line x1="20" y1="165" x2="112" y2="165" stroke="#B89552" stroke-width="3"/>
                <!-- Head -->
                <circle cx="66" cy="48" r="34" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.6"/>
                <path d="M32 46 C32 12, 100 12, 100 46 C88 30, 44 30, 32 46 Z" fill="#3B1A18"/>
                <circle cx="40" cy="20" r="13" fill="#3B1A18"/>
                <circle cx="40" cy="20" r="4.5" fill="#B89552"/>
                <circle cx="62" cy="50" r="3" fill="#3B1A18"/>
                <circle cx="80" cy="50" r="3" fill="#3B1A18"/>
                <circle cx="56" cy="59" r="5" fill="#D68984" opacity="0.45"/>
                <circle cx="86" cy="59" r="5" fill="#D68984" opacity="0.45"/>
                <path d="M64 62 Q71 69 78 62" fill="none" stroke="#5C1D1A" stroke-width="2.4" stroke-linecap="round"/>
              </g>

              <!-- Wooden Workshop Table -->
              <rect x="396" y="294" width="600" height="24" rx="5" fill="#8C5B38" stroke="#5C1D1A" stroke-width="2.6"/>
              <rect x="424" y="318" width="18" height="74" fill="#5C1D1A"/>
              <rect x="948" y="318" width="18" height="74" fill="#5C1D1A"/>

              <!-- Large 50x50cm White Cotton Cloth on Table -->
              <rect x="466" y="114" width="336" height="186" rx="6" fill="#FFFFFF" stroke="#7B2824" stroke-width="2.6"/>
              <rect x="478" y="126" width="312" height="162" rx="3" fill="none" stroke="#B89552" stroke-width="1.2" stroke-dasharray="5 4"/>

              <!-- Blooming Thai-Japanese Kyo-Yuzen Motif -->
              <g class="intro-cloth-bloom">
                <circle cx="634" cy="206" r="62" fill="#7B2824" opacity="0.09"/>
                <ellipse cx="634" cy="166" rx="15" ry="28" fill="#7B2824" opacity="0.9"/>
                <ellipse cx="634" cy="246" rx="15" ry="28" fill="#7B2824" opacity="0.9"/>
                <ellipse cx="594" cy="206" rx="28" ry="15" fill="#7B2824" opacity="0.9"/>
                <ellipse cx="674" cy="206" rx="28" ry="15" fill="#7B2824" opacity="0.9"/>
                <ellipse cx="606" cy="178" rx="12" ry="22" transform="rotate(-45 606 178)" fill="#9E332E" opacity="0.8"/>
                <ellipse cx="662" cy="178" rx="12" ry="22" transform="rotate(45 662 178)" fill="#9E332E" opacity="0.8"/>
                <ellipse cx="606" cy="234" rx="12" ry="22" transform="rotate(45 606 234)" fill="#9E332E" opacity="0.8"/>
                <ellipse cx="662" cy="234" rx="12" ry="22" transform="rotate(-45 662 234)" fill="#9E332E" opacity="0.8"/>
                <circle cx="634" cy="206" r="18" fill="#B89552"/>
                <circle cx="634" cy="206" r="7" fill="#FFFFFF"/>
              </g>

              <!-- Animated Painting Arm + Brush Sweeping Across Cloth -->
              <g class="intro-paint-arm">
                <path d="M358 190 L520 206 L516 232 L352 216 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.6"/>
                <circle cx="524" cy="218" r="12" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.2"/>
                <!-- Paint Brush -->
                <path d="M524 218 L610 198 L613 209 L527 229 Z" fill="#8C5B38" stroke="#5C1D1A" stroke-width="1.8"/>
                <path d="M610 198 Q630 198 634 205 Q628 214 612 209 Z" fill="#7B2824"/>
              </g>

              <!-- Gold Paint Sparkles -->
              <g class="intro-paint-spark" fill="#B89552">
                <path d="M542 152 L547 162 L557 167 L547 172 L542 182 L537 172 L527 167 L537 162 Z"/>
                <path d="M726 236 L730 244 L738 248 L730 252 L726 260 L722 252 L714 248 L722 244 Z"/>
              </g>

              <!-- Paint Bowls on Right Side of Table -->
              <g transform="translate(838, 250)">
                <rect x="0" y="14" width="38" height="30" rx="5" fill="#7B2824" stroke="#5C1D1A" stroke-width="2"/>
                <rect x="46" y="14" width="38" height="30" rx="5" fill="#B89552" stroke="#5C1D1A" stroke-width="2"/>
                <rect x="92" y="14" width="38" height="30" rx="5" fill="#9E332E" stroke="#5C1D1A" stroke-width="2"/>
              </g>
            </g>

            <!-- ==================== ACT 3: WRAPPING & HOLDING UP BUNDLE ==================== -->
            <g class="intro-scene-3">
              <!-- Cheerful Radiating Burst Lines -->
              <g stroke="#B89552" stroke-width="2.5" stroke-linecap="round" opacity="0.55">
                <line x1="560" y1="34" x2="560" y2="62"/>
                <line x1="454" y1="68" x2="474" y2="90"/>
                <line x1="666" y1="68" x2="646" y2="90"/>
                <line x1="398" y1="144" x2="426" y2="152"/>
                <line x1="722" y1="144" x2="694" y2="152"/>
              </g>

              <!-- Centered Character Raising Finished Furoshiki -->
              <g class="intro-cheer-body" transform="translate(494, 118)">
                <path d="M18 96 Q66 80 114 96 L128 264 H4 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.6"/>
                <path d="M48 92 L66 132 L84 92" fill="none" stroke="#7B2824" stroke-width="4.5" stroke-linecap="round"/>
                <rect x="14" y="156" width="104" height="26" rx="3" fill="#7B2824"/>
                <line x1="14" y1="169" x2="118" y2="169" stroke="#B89552" stroke-width="3"/>

                <!-- Left & Right Raising Arms -->
                <g class="intro-wrap-arm-l">
                  <path d="M22 108 L-28 164 L-8 178 L34 128 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.5"/>
                  <circle cx="-18" cy="172" r="11" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.2"/>
                </g>
                <g class="intro-wrap-arm-r">
                  <path d="M110 108 L160 164 L140 178 L98 128 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.5"/>
                  <circle cx="150" cy="172" r="11" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.2"/>
                </g>

                <!-- Happy Character Head -->
                <circle cx="66" cy="48" r="34" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.6"/>
                <path d="M32 46 C32 12, 100 12, 100 46 C88 30, 44 30, 32 46 Z" fill="#3B1A18"/>
                <circle cx="40" cy="20" r="13" fill="#3B1A18"/>
                <circle cx="40" cy="20" r="4.5" fill="#B89552"/>
                <!-- Happy Smiling Eyes -->
                <path d="M50 50 Q56 44 62 50" fill="none" stroke="#3B1A18" stroke-width="2.8" stroke-linecap="round"/>
                <path d="M70 50 Q76 44 82 50" fill="none" stroke="#3B1A18" stroke-width="2.8" stroke-linecap="round"/>
                <circle cx="46" cy="59" r="5.5" fill="#D68984" opacity="0.5"/>
                <circle cx="86" cy="59" r="5.5" fill="#D68984" opacity="0.5"/>
                <path d="M58 62 Q66 72 74 62" fill="none" stroke="#5C1D1A" stroke-width="2.6" stroke-linecap="round"/>
              </g>

              <!-- Finished Wrapped Furoshiki Bundle Lifting Proudly -->
              <g class="intro-wrap-bundle" transform="translate(476, 174)">
                <path d="M14 96 Q12 42 84 32 Q156 42 154 96 Q152 146 84 152 Q16 146 14 96 Z" fill="#7B2824" stroke="#FFFFFF" stroke-width="3"/>
                <path d="M28 110 Q84 134 140 110" fill="none" stroke="#F5E6C8" stroke-width="2.8" stroke-linecap="round"/>
                <circle cx="84" cy="90" r="18" fill="none" stroke="#B89552" stroke-width="2" stroke-dasharray="4 3"/>
                <path d="M84 36 C56 -2, 22 6, 36 40 C46 56, 70 48, 84 36 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="2.5"/>
                <path d="M84 36 C112 -2, 146 6, 132 40 C122 56, 98 48, 84 36 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="2.5"/>
                <ellipse cx="84" cy="38" rx="14" ry="10" fill="#FFFFFF" stroke="#7B2824" stroke-width="2.4"/>
              </g>
            </g>

            <!-- ==================== ACT 4: FINALE REVEAL & INVITATION ==================== -->
            <g class="intro-scene-4">
              <!-- Flying Cranes in Upper Sky -->
              <g class="intro-finale-cranes" transform="translate(804, 52)">
                <path d="M10 66 Q26 50 42 60 Q28 66 10 66 Z" fill="#7B2824" opacity="0.7"/>
                <path d="M58 44 Q80 22 98 38 Q78 48 58 44 Z" fill="#7B2824" opacity="0.85"/>
                <path d="M118 24 Q144 4 166 20 Q140 30 118 24 Z" fill="#7B2824"/>
              </g>

              <!-- Waving Character on Left -->
              <g transform="translate(154, 138)">
                <ellipse cx="64" cy="248" rx="54" ry="9" fill="#5C1D1A" opacity="0.14"/>
                <path d="M22 94 Q64 80 106 94 L118 244 H10 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.6"/>
                <path d="M46 90 L64 128 L82 90" fill="none" stroke="#7B2824" stroke-width="4.2" stroke-linecap="round"/>
                <rect x="18" y="150" width="92" height="24" rx="3" fill="#7B2824"/>
                <line x1="18" y1="162" x2="110" y2="162" stroke="#B89552" stroke-width="3"/>

                <!-- Waving Right Arm -->
                <g class="intro-wave-arm">
                  <path d="M104 106 L146 48 L162 60 L118 122 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.5"/>
                  <circle cx="156" cy="50" r="11" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.2"/>
                </g>

                <!-- Left Hand Holding Finished Furoshiki -->
                <path d="M24 108 L-10 154 L8 166 L36 126 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.4"/>
                <g transform="translate(-32, 152)">
                  <path d="M10 30 Q10 8 34 6 Q58 8 58 30 Q56 54 34 56 Q12 54 10 30 Z" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
                  <path d="M34 8 C22 -8, 6 -2, 16 12 Z" fill="#5C1D1A"/>
                  <path d="M34 8 C46 -8, 62 -2, 52 12 Z" fill="#5C1D1A"/>
                  <circle cx="34" cy="9" r="5.5" fill="#FFFFFF" stroke="#7B2824" stroke-width="2"/>
                </g>

                <!-- Head -->
                <circle cx="64" cy="48" r="32" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.6"/>
                <path d="M32 46 C32 14, 96 14, 96 46 C84 30, 44 30, 32 46 Z" fill="#3B1A18"/>
                <circle cx="38" cy="20" r="12" fill="#3B1A18"/>
                <circle cx="38" cy="20" r="4" fill="#B89552"/>
                <path d="M48 48 Q54 42 60 48" fill="none" stroke="#3B1A18" stroke-width="2.6" stroke-linecap="round"/>
                <path d="M68 48 Q74 42 80 48" fill="none" stroke="#3B1A18" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="44" cy="57" r="5" fill="#D68984" opacity="0.5"/>
                <circle cx="84" cy="57" r="5" fill="#D68984" opacity="0.5"/>
                <path d="M56 60 Q64 69 72 60" fill="none" stroke="#5C1D1A" stroke-width="2.4" stroke-linecap="round"/>
              </g>

              <!-- Editorial Finale Title Lockup -->
              <g class="intro-finale-title">
                <text x="690" y="150" text-anchor="middle" fill="#7F4C49" font-size="16" font-weight="800" letter-spacing="4">NIHONSAI CMRU 29 • PRESENTING</text>
                <text x="690" y="236" text-anchor="middle" fill="#7B2824" font-size="82" font-weight="900" letter-spacing="-2">FUROSHIKI</text>
                <line x1="470" y1="262" x2="910" y2="262" stroke="#B89552" stroke-width="2"/>
                <text x="690" y="302" text-anchor="middle" fill="#5C1D1A" font-size="25" font-weight="800">ฝ่ายฟุโรชิกิ × ศิลปะเพนต์ผ้า Kyo-Yuzen</text>
                <text x="690" y="338" text-anchor="middle" fill="#7F4C49" font-size="17" font-weight="600">พร้อมเข้าสู่แผนจัดซุ้ม เวิร์กชอป และงบประมาณ</text>
              </g>

              <!-- Carved Hanko Seal Stamp -->
              <g class="intro-finale-hanko" transform="translate(944, 174)">
                <rect width="58" height="58" rx="6" fill="#FFFFFF" stroke="#7B2824" stroke-width="3.5"/>
                <rect x="5" y="5" width="48" height="48" rx="3" fill="none" stroke="#7B2824" stroke-width="1.2" opacity="0.55"/>
                <text x="29" y="40" text-anchor="middle" fill="#7B2824" font-family="Noto Serif JP, serif" font-size="30" font-weight="900">結</text>
              </g>
            </g>
          </svg>
          <div class="intro-timeline-track"><div class="intro-timeline-fill"></div></div>
        </div>

        <div class="intro-bottom-bar pattern-seigaiha">
          <div class="intro-caption-stack">
            <div class="intro-caption intro-cap-1">
              <span class="intro-caption-tag">Scene 1 • โรงอาบน้ำ Sento</span>
              <span class="intro-caption-text">เรื่องเริ่มจากหน้าโรงอาบน้ำญี่ปุ่น ที่คนพกผ้าสี่เหลี่ยมผืนหนึ่งไปห่อเสื้อผ้าทุกวัน</span>
            </div>
            <div class="intro-caption intro-cap-2">
              <span class="intro-caption-tag">Scene 2 • เพนต์ผ้า Kyo-Yuzen</span>
              <span class="intro-caption-text">ปีนี้เราชวนทุกคนมาลงสีและวาดลายไทย-ญี่ปุ่นลงบนผ้าฝ้าย 50 × 50 ซม. ด้วยตัวเอง</span>
            </div>
            <div class="intro-caption intro-cap-3">
              <span class="intro-caption-tag">Scene 3 • พับ ห่อ ผูกปม</span>
              <span class="intro-caption-text">ลองห่อกล่องเบนโตะ ขวดน้ำ หรือผูกเป็นกระเป๋า แล้วนำผ้าฝีมือตัวเองกลับไปใช้ได้จริง</span>
            </div>
            <div class="intro-caption intro-cap-4">
              <span class="intro-caption-tag">Ready • เริ่มนำเสนอ</span>
              <span class="intro-caption-text">พร้อมแล้ว กดปุ่มถัดไป (→) เพื่อดูแผนจัดซุ้มและรายละเอียดทั้งหมดของฝ่ายฟุโรชิกิ</span>
            </div>
          </div>

          <div class="intro-controls">
            <button type="button" class="intro-action-btn" onclick="window.replayIntro()">↻ เล่นซ้ำ Intro</button>
            <button type="button" class="intro-action-btn primary" onclick="window.nextSlide()">เข้าสู่เนื้อหา ▶</button>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 2,
    section: 'Title',
    shortTitle: '2. หน้าปก',
    kicker: 'NIHONSAI CMRU ครั้งที่ 29 • แผนงานฝ่ายฟุโรชิกิ',
    title: 'ฝ่ายฟุโรชิกิ (Furoshiki × Kyo-Yuzen)',
    jpSubtitle: '風呂敷 × 京友禅 | แผนจัดซุ้มและกิจกรรม',
    speakerNotes:
      'นี่คือภาพรวมแผนงานของฝ่ายฟุโรชิกิในงานนิฮงไซ ครั้งที่ 29 ครับ เดี๋ยวเราจะไล่ดูทีละเรื่อง ตั้งแต่ที่มาของธีมโรงอาบน้ำ แนวคิดซุ้ม ตัวอย่างกิจกรรมเพนต์กับห่อผ้า ไปจนถึงงบประมาณและแผนสำรองงบ 0 บาทครับ',
    render: () => `
      <div class="bold-cover">
        <div class="bold-cover-top">
          แผนจัดซุ้ม <strong>ฝ่ายฟุโรชิกิ (Furoshiki × Kyo-Yuzen)</strong> งาน Nihonsai CMRU ครั้งที่ 29
          ใช้ธีมโรงอาบน้ำญี่ปุ่น (Sento) คู่กับเวิร์กชอปเพนต์ผ้าลายไทย-ญี่ปุ่น สอนห่อผ้า และตารางคำนวณงบประมาณ
        </div>

        <div class="bold-cover-center">
          <div class="pattern-seigaiha" aria-hidden="true" style="position: absolute; left: 0; right: 0; top: 50%; transform: translateY(-50%); height: 148px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--gold-hairline); pointer-events: none; z-index: 0;"></div>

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
            ธีมซุ้ม: โรงอาบน้ำ Sento × ผ้าไทย-ญี่ปุ่น<br/>
            กิจกรรม: เพนต์ผ้า Kyo-Yuzen + สอนห่อผ้า
          </div>
          <div style="text-align: right;">
            ฝ่ายฟุโรชิกิ<br/>
            Nihonsai CMRU ครั้งที่ 29
          </div>
        </div>
      </div>
    `
  },
  {
    id: 3,
    section: 'Sento Origin Story',
    shortTitle: '3. เรื่องเล่าโรงอาบน้ำ',
    kicker: 'ORIGIN STORY: SENTO BATHHOUSE',
    title: 'เรื่องเล่าจาก "โรงอาบน้ำ" ที่มาของฟุโรชิกิ',
    jpSubtitle: '風呂敷の由来 (ฟุโระ = อาบน้ำ, ชิกิ = ปูรอง)',
    speakerNotes:
      'เริ่มจากที่มาของชื่อฟุโรชิกิก่อนเลยครับ คำว่า ฟุโระ แปลว่าอาบน้ำ ส่วน ชิกิ แปลว่าปูรอง สมัยก่อนเวลาคนญี่ปุ่นไปโรงอาบน้ำสาธารณะ หรือ Sento เขาจะพกผ้าผืนสี่เหลี่ยมติดตัวไปด้วย ตอนเปลี่ยนชุดก็ปูผ้ารองพื้น ห่อเสื้อผ้าตัวเองเก็บไว้จะได้ไม่สลับกับคนอื่น พออาบน้ำเสร็จก็ปูผ้ายืนเช็ดตัวแล้วห่อเสื้อผ้าเปียกกลับบ้านครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">ORIGIN STORY: SENTO BATHHOUSE</div>
        <h2 class="slide-title">เรื่องเล่าจาก "โรงอาบน้ำ" ที่มาของฟุโรชิกิ</h2>
        <div class="slide-subtitle-jp">風呂 (Furo = อาบน้ำ) + 敷 (Shiki = ปูรอง)</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 22px;">
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
          <div class="kanji-callout" style="margin-bottom: 0;">
            <div class="kanji-big">風呂敷</div>
            <div>
              <div style="font-size: 16px; font-weight: 800; color: var(--indigo);">ผ้าผืนเดียวที่ใช้ในโรงอาบน้ำ Sento</div>
              <div style="font-size: 14px; color: var(--sumi); line-height: 1.5; margin-top: 3px;">
                จุดเริ่มต้นของผ้าห่อฟุโรชิกิไม่ได้เริ่มจากการห่อของขวัญ แต่เริ่มจากของใช้ติดตัวเวลาไปอาบน้ำสาธารณะในญี่ปุ่น
              </div>
            </div>
          </div>

          <div class="story-beat-list">
            <div class="story-beat-item">
              <span class="story-beat-num">1</span>
              <div class="story-beat-body">
                <strong>ปูรองพื้นตอนเปลี่ยนเสื้อผ้า</strong>
                กางผ้าลงบนพื้นห้องเปลี่ยนเสื้อผ้า ไว้ยืนเปลี่ยนชุดหรือเช็ดตัวหลังอาบน้ำเสร็จ
              </div>
            </div>
            <div class="story-beat-item">
              <span class="story-beat-num">2</span>
              <div class="story-beat-body">
                <strong>ห่อชุดตัวเองไม่ให้สลับกับคนอื่น</strong>
                แต่ละบ้านมีลายผ้าและสีของตัวเอง พอห่อเก็บในตะกร้าหวายก็จำได้ทันทีว่าเป็นของใคร
              </div>
            </div>
            <div class="story-beat-item">
              <span class="story-beat-num">3</span>
              <div class="story-beat-body">
                <strong>ผูกหิ้วของใช้กลับบ้าน</strong>
                อาบน้ำเสร็จก็นำผ้าผืนเดิมมาห่อเสื้อผ้ากับขันไม้ถือกลับบ้านได้ในผืนเดียว
              </div>
            </div>
          </div>
        </div>

        <div class="motion-stage-card pattern-asanoha">
          <svg class="motion-svg" viewBox="0 0 460 300" aria-label="Animated Sento Bathhouse Scene">
            <!-- Soft Bathhouse Backdrop -->
            <rect width="460" height="300" fill="#FAF8F5"/>
            <!-- Subtle Tile Wall at Bottom -->
            <g stroke="#E2DFDA" stroke-width="1">
              <line x1="0" y1="226" x2="460" y2="226"/>
              <line x1="0" y1="252" x2="460" y2="252"/>
              <line x1="0" y1="278" x2="460" y2="278"/>
              <line x1="60" y1="226" x2="60" y2="300"/>
              <line x1="120" y1="226" x2="120" y2="300"/>
              <line x1="180" y1="226" x2="180" y2="300"/>
              <line x1="240" y1="226" x2="240" y2="300"/>
              <line x1="300" y1="226" x2="300" y2="300"/>
              <line x1="360" y1="226" x2="360" y2="300"/>
              <line x1="420" y1="226" x2="420" y2="300"/>
            </g>

            <!-- Inner Bath Doorway Glow -->
            <rect x="48" y="34" width="234" height="202" rx="4" fill="#EFEAE4" stroke="#5C1D1A" stroke-width="4"/>
            <!-- Warm Bath Sun Silhouette Inside -->
            <circle cx="165" cy="182" r="56" fill="#7B2824" opacity="0.11"/>

            <!-- Animated Rising Steam Wisps -->
            <g fill="none" stroke="#B89552" stroke-width="2.6" stroke-linecap="round">
              <path class="sento-steam-1" d="M116 208 Q104 186 118 166 Q130 148 116 128"/>
              <path class="sento-steam-2" d="M166 212 Q178 188 164 166 Q152 146 168 124"/>
              <path class="sento-steam-3" d="M214 206 Q202 184 216 164 Q228 146 214 128"/>
            </g>

            <!-- Wooden Noren Rod -->
            <rect x="34" y="42" width="262" height="8" rx="4" fill="#5C1D1A"/>

            <!-- 3 Swaying Crimson Noren Curtain Panels -->
            <g class="sento-noren-1">
              <rect x="56" y="48" width="68" height="106" rx="2" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.5"/>
              <line x1="64" y1="142" x2="116" y2="142" stroke="#B89552" stroke-width="1.2" opacity="0.7"/>
            </g>
            <g class="sento-noren-2">
              <rect x="131" y="48" width="68" height="106" rx="2" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.5"/>
              <circle cx="165" cy="98" r="24" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.9"/>
              <text x="165" y="108" text-anchor="middle" fill="#FFFFFF" font-family="Noto Serif JP, serif" font-size="28" font-weight="800">ゆ</text>
              <line x1="139" y1="142" x2="191" y2="142" stroke="#B89552" stroke-width="1.2" opacity="0.7"/>
            </g>
            <g class="sento-noren-3">
              <rect x="206" y="48" width="68" height="106" rx="2" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.5"/>
              <line x1="214" y1="142" x2="266" y2="142" stroke="#B89552" stroke-width="1.2" opacity="0.7"/>
            </g>

            <!-- Wooden Bath Bucket on Left Foreground -->
            <g transform="translate(66, 200)">
              <path d="M6 12 H54 L50 42 H10 Z" fill="#C9A875" stroke="#5C1D1A" stroke-width="2"/>
              <line x1="7" y1="22" x2="53" y2="22" stroke="#5C1D1A" stroke-width="2"/>
              <line x1="9" y1="33" x2="51" y2="33" stroke="#5C1D1A" stroke-width="2"/>
              <ellipse cx="30" cy="12" rx="24" ry="5" fill="#E3CBA2" stroke="#5C1D1A" stroke-width="2"/>
            </g>

            <!-- Locker Room Wooden Bench & Rattan Basket on Right -->
            <rect x="298" y="218" width="138" height="12" rx="3" fill="#8C5B38" stroke="#5C1D1A" stroke-width="2"/>
            <rect x="310" y="230" width="10" height="32" fill="#5C1D1A"/>
            <rect x="414" y="230" width="10" height="32" fill="#5C1D1A"/>

            <!-- Rattan Basket -->
            <path d="M312 184 H422 L414 218 H320 Z" fill="#DFC59B" stroke="#5C1D1A" stroke-width="2"/>
            <line x1="316" y1="196" x2="418" y2="196" stroke="#8C5B38" stroke-width="1.4"/>
            <line x1="318" y1="207" x2="416" y2="207" stroke="#8C5B38" stroke-width="1.4"/>

            <!-- Animated Breathing Furoshiki Bundle inside Basket -->
            <g class="sento-bundle">
              <path d="M332 184 Q332 146 367 142 Q402 146 402 184 Z" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
              <path d="M342 174 Q367 186 392 174" fill="none" stroke="#F5E6C8" stroke-width="2" stroke-linecap="round"/>
              <path d="M367 144 C350 118, 330 124, 340 144 C346 154, 360 150, 367 144 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="1.8"/>
              <path d="M367 144 C384 118, 404 124, 394 144 C388 154, 374 150, 367 144 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="1.8"/>
              <circle cx="367" cy="145" r="7" fill="#FFFFFF" stroke="#7B2824" stroke-width="2"/>
            </g>

            <!-- Subtle Caption inside Scene -->
            <text x="165" y="286" text-anchor="middle" fill="#7F4C49" font-size="11.5" font-weight="700">ม่านโนเร็น ゆ (ห้องอาบน้ำ) • ตะกร้าวางผ้าห่อฟุโรชิกิ</text>
          </svg>

          <div class="story-step-bar">
            <div class="story-step-pill beat-3-1"><strong>1</strong> ปูผ้ารองพื้น</div>
            <div class="story-step-pill beat-3-2"><strong>2</strong> ห่อเสื้อผ้ากันสลับ</div>
            <div class="story-step-pill beat-3-3"><strong>3</strong> หิ้วของกลับบ้าน</div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 4,
    section: 'Booth Concept',
    shortTitle: '4. แนวคิดจัดซุ้ม',
    kicker: 'BOOTH DESIGN & THAI-JAPANESE PATTERNS',
    title: 'แนวคิดตกแต่งซุ้มและลายผ้าไทย-ญี่ปุ่น',
    jpSubtitle: '銭湯ロッカールーム × タイ・日本文様 (จำลองบรรยากาศ Sento ในซุ้ม)',
    speakerNotes:
      'เราเลยหยิบเรื่องโรงอาบน้ำมาทำเป็นธีมตกแต่งซุ้มตามภาพทางขวาครับ ด้านหน้าแขวนม่านโนเร็นตัว ゆ กับผ้าลายไทย-ญี่ปุ่นให้สะดุดตาตั้งแต่ระยะไกล ข้างในมีชั้นไม้กับตะกร้าหวายวางผ้าตัวอย่าง แล้วแบ่งโต๊ะชัดเจนเป็น 2 ฝั่ง ฝั่งซ้ายสอนห่อผ้า ฝั่งขวาเพนต์ผ้าครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">BOOTH DESIGN & THAI-JAPANESE PATTERNS</div>
        <h2 class="slide-title">แนวคิดตกแต่งซุ้มและลายผ้าไทย-ญี่ปุ่น</h2>
        <div class="slide-subtitle-jp">จำลองห้องเปลี่ยนเสื้อผ้า Sento คู่กับผ้าแขวนลายไทยและญี่ปุ่น</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 22px;">
        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
          <div class="washi-card indigo-accent" style="flex: 1;">
            <h3 style="display:flex; align-items:center; gap:8px;">
              ${ICONS.noren} บรรยากาศซุ้มแบบห้องแต่งตัว Sento
            </h3>
            <ul class="bullet-list" style="margin-top: 6px;">
              <li>แขวนม่านโนเร็นสัญลักษณ์ <strong>ゆ (Yu)</strong> และผ้าลายไทย-ญี่ปุ่นด้านบน ดึงสายตาจากระยะไกล</li>
              <li>วางชั้นไม้กับตะกร้าหวายโชว์ผ้าตัวอย่าง เป็นมุมถ่ายรูปและเล่าที่มาของฟุโรชิกิได้ทันที</li>
              <li>จัดโต๊ะหน้างานแยก 2 ฝั่งชัดเจน: ฝั่งซ้ายสอนห่อผ้า และฝั่งขวาเพนต์ผ้า</li>
            </ul>
          </div>

          <div class="washi-card akane-accent">
            <h3 style="display:flex; align-items:center; gap:8px;">
              ${ICONS.cloth} ลายผ้าไทยและญี่ปุ่นที่ใช้ในซุ้ม
            </h3>
            <ul class="bullet-list" style="margin-top: 6px;">
              <li>ลายญี่ปุ่น: ลายคลื่น Seigaiha, ลายใบกัญชง Asanoha และดอกซากุระ</li>
              <li>ลายไทย: ลายประจำยาม ลายกนก และโทนสีผ้าทอพื้นเมือง</li>
            </ul>
          </div>
        </div>

        <div class="booth-photo-card pattern-asanoha" style="padding: 14px; border-color: var(--gold-hairline); justify-content: space-between;">
          <div class="pattern-seigaiha" aria-hidden="true" style="height: 8px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid rgba(123, 40, 36, 0.14);"></div>
          <div class="booth-photo-frame" style="height: 318px; box-shadow: inset 0 0 0 1px rgba(184, 149, 82, 0.42);">
            <img src="assets/booth-concept.jpg" alt="ภาพจำลองการจัดซุ้ม Furoshiki x Kyoyuzen" />
          </div>
          <div class="booth-photo-caption" style="padding-top: 6px;">
            <strong>ภาพจำลองซุ้ม Furoshiki × Kyōyuzen</strong>
            <span>ซ้าย: โซนห่อผ้า • ขวา: โซนเพนต์ผ้า</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 5,
    section: 'Why Paint • Step 1/3',
    shortTitle: '5. ปัญหาเดิม: พับจบไว',
    kicker: 'STORY 1 OF 3 • ปัญหาจากปีก่อนๆ',
    title: 'ขั้นที่ 1: สอนพับอย่างเดียวจบไวและไม่มีของกลับบ้าน',
    jpSubtitle: '課題 (ลองนึกภาพหน้างานเมื่อปีก่อนๆ ที่สอนพับผ้าเพียงอย่างเดียว)',
    speakerNotes:
      'มาดูเหตุผลกันทีละขั้นครับว่าทำไมปีนี้เราถึงเพิ่มการเพนต์ผ้า เริ่มจากขั้นแรกคือปัญหาจากปีก่อนๆ ครับ ตามภาพในกรอบเลย สอนพับอย่างเดียวไม่กี่นาทีก็จบ คนที่มาแวะได้ลองพับจริง แต่พอเดินออกจากซุ้มก็มือเปล่า ไม่มีของอะไรติดมือกลับบ้านเลยครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">STORY 1 OF 3 • ปัญหาจากปีก่อนๆ</div>
        <h2 class="slide-title">ขั้นที่ 1: สอนพับอย่างเดียวจบไวและไม่มีของกลับบ้าน</h2>
        <div class="slide-subtitle-jp">จุดเริ่มต้นที่ทำให้ทีมอยากเพิ่มกิจกรรมให้คนร่วมงานได้ลงมือทำต่อ</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 22px;">
        <div class="motion-stage-card pattern-asanoha">
          <svg class="motion-svg" viewBox="0 0 460 296" aria-label="Story Scene 1: Folding Only Ends Quickly">
            <rect width="460" height="296" fill="#FAF8F5"/>
            <line x1="0" y1="246" x2="460" y2="246" stroke="#DDD4C8" stroke-width="2"/>
            <rect x="0" y="246" width="460" height="50" fill="#EFEAE3"/>

            <!-- Fast-Ticking Wall Clock (Shows Activity Ends in Minutes) -->
            <g transform="translate(80, 62)">
              <circle cx="0" cy="0" r="30" fill="#FFFFFF" stroke="#7B2824" stroke-width="2.5"/>
              <circle cx="0" cy="0" r="24" fill="none" stroke="#B89552" stroke-width="1" stroke-dasharray="2 4"/>
              <line x1="0" y1="0" x2="0" y2="-13" stroke="#5C1D1A" stroke-width="2.5" stroke-linecap="round"/>
              <line class="why-clock-fast" x1="0" y1="0" x2="0" y2="-19" stroke="#9E332E" stroke-width="2.2" stroke-linecap="round"/>
              <circle cx="0" cy="0" r="3" fill="#7B2824"/>
              <text x="0" y="44" text-anchor="middle" fill="#7F4C49" font-size="10.5" font-weight="800">2-3 นาทีจบ</text>
            </g>

            <!-- Booth Table with Demo Cloth Remaining on Table -->
            <rect x="44" y="182" width="166" height="14" rx="3" fill="#8C5B38" stroke="#5C1D1A" stroke-width="2"/>
            <rect x="56" y="196" width="10" height="50" fill="#5C1D1A"/>
            <rect x="188" y="196" width="10" height="50" fill="#5C1D1A"/>
            <!-- Demo Cloth Left Behind -->
            <rect x="92" y="160" width="68" height="22" rx="4" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.5"/>
            <text x="126" y="175" text-anchor="middle" fill="#FFFFFF" font-size="9" font-weight="700">ผ้าตัวอย่างซุ้ม</text>

            <!-- Staff Character Behind Table Waving Goodbye -->
            <g transform="translate(88, 92)">
              <path d="M14 50 Q38 42 62 50 L68 90 H8 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2"/>
              <path d="M28 48 L38 66 L48 48" fill="none" stroke="#7B2824" stroke-width="3"/>
              <circle cx="38" cy="24" r="19" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2"/>
              <path d="M19 22 C19 4, 57 4, 57 22 C50 14, 26 14, 19 22 Z" fill="#3B1A18"/>
              <circle cx="32" cy="25" r="2" fill="#3B1A18"/>
              <circle cx="44" cy="25" r="2" fill="#3B1A18"/>
              <path d="M34 32 Q38 35 42 32" fill="none" stroke="#5C1D1A" stroke-width="1.8" stroke-linecap="round"/>
            </g>

            <!-- Visitor Walking Away Empty-Handed -->
            <g class="why-visitor-leave" transform="translate(232, 114)">
              <ellipse cx="40" cy="134" rx="28" ry="6" fill="#5C1D1A" opacity="0.14"/>
              <rect x="28" y="96" width="10" height="34" rx="4" fill="#5C1D1A"/>
              <rect x="44" y="96" width="10" height="34" rx="4" fill="#7F4C49"/>
              <path d="M18 46 Q40 38 62 46 L68 100 H12 Z" fill="#EFEAE3" stroke="#5C1D1A" stroke-width="2.2"/>
              <circle cx="40" cy="22" r="20" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.2"/>
              <path d="M20 20 C20 2, 60 2, 60 20 C52 12, 28 12, 20 20 Z" fill="#3B1A18"/>
              <circle cx="44" cy="23" r="2.2" fill="#3B1A18"/>
              <circle cx="52" cy="23" r="2.2" fill="#3B1A18"/>
              <line x1="44" y1="31" x2="51" y2="31" stroke="#5C1D1A" stroke-width="1.8" stroke-linecap="round"/>
              <!-- Empty Hand Dotted Silhouette -->
              <circle cx="72" cy="84" r="14" fill="none" stroke="#9E332E" stroke-width="1.8" stroke-dasharray="3 3"/>
              <path d="M67 79 L77 89 M77 79 L67 89" stroke="#9E332E" stroke-width="1.8"/>
            </g>

            <!-- Thought Bubble Above Leaving Visitor -->
            <g class="why-thought-pop" transform="translate(260, 34)">
              <rect width="166" height="44" rx="10" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.8"/>
              <text x="83" y="20" text-anchor="middle" fill="#7B2824" font-size="11.5" font-weight="800">"พับเสร็จไวจัง..."</text>
              <text x="83" y="35" text-anchor="middle" fill="#7F4C49" font-size="10.5" font-weight="700">ไม่มีของติดมือกลับบ้าน</text>
            </g>
          </svg>

          <div class="story-step-bar">
            <div class="story-step-pill" style="background: var(--indigo); color: #FFFFFF; border-color: var(--indigo);"><strong>1</strong> ปัญหาเดิม</div>
            <div class="story-step-pill"><strong>2</strong> ลองคิดมัดย้อม</div>
            <div class="story-step-pill"><strong>3</strong> เลือก Kyo-Yuzen</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
          <div class="washi-card hinoki-accent" style="flex: 1;">
            <span class="step-number-pill muted">ขั้นที่ 1 / 3 • ปัญหาเดิม</span>
            <h3>ทำไมสอนพับอย่างเดียวถึงยังไม่พอ</h3>
            <ul class="bullet-list" style="margin-top: 10px; gap: 10px;">
              <li>การสอนพับผ้าฟุโรชิกิใช้เวลาแค่ 2-3 นาทีก็เสร็จ คนร่วมงานไม่ค่อยได้อยู่เล่นนาน</li>
              <li>ผ้าที่ใช้ฝึกเป็นผ้าตัวอย่างของซุ้ม พอพับเสร็จก็ต้องวางคืนไว้บนโต๊ะ</li>
              <li>ผู้ร่วมงานเดินออกมามือเปล่า ไม่มีของที่ระลึกติดมือกลับบ้านไปใช้งานจริง</li>
            </ul>
          </div>

          <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
            ${ICONS.bulb}
            <span>โจทย์ของเราในปีนี้คือ อยากให้คนร่วมงานได้ลงมือทำผ้าของตัวเองแล้วนำกลับบ้านได้จริง</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 6,
    section: 'Why Paint • Step 2/3',
    shortTitle: '6. ตัดออก: มัดย้อม',
    kicker: 'STORY 2 OF 3 • ทางเลือกที่ตัดออก',
    title: 'ขั้นที่ 2: ลองคิดเรื่องมัดย้อม (Shibori) แต่หน้างานไม่เหมาะ',
    jpSubtitle: '検討した案 (ถังย้อม น้ำล้าง และราวตากไม่เหมาะกับพื้นที่ซุ้ม)',
    speakerNotes:
      'พออยากให้มีของกลับบ้าน ขั้นที่สองตอนแรกเราก็ลองคิดเรื่องมัดย้อม Shibori ดูครับ แต่พอลองเช็กหน้างานตามภาพในกรอบ อุปกรณ์มันเยอะมาก ทั้งถังน้ำย้อม ถุงมือ ราวตาก แถมจัดการน้ำล้างในซุ้มลำบาก เสี่ยงเลอะพื้นที่งาน เราเลยต้องตัดมัดย้อมออกไปครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">STORY 2 OF 3 • ทางเลือกที่ตัดออก</div>
        <h2 class="slide-title">ขั้นที่ 2: ลองคิดเรื่องมัดย้อม (Shibori) แต่หน้างานไม่เหมาะ</h2>
        <div class="slide-subtitle-jp">เช็กอุปกรณ์และพื้นที่ซุ้มจริงแล้วพบข้อจำกัดเรื่องน้ำและพื้นที่ตากผ้า</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 22px;">
        <div class="motion-stage-card pattern-shippou">
          <svg class="motion-svg" viewBox="0 0 460 296" aria-label="Story Scene 2: Why Shibori Tie-Dye Was Ruled Out">
            <rect width="460" height="296" fill="#FAF8F5"/>
            <!-- Cramped Booth Boundary Dashed Box -->
            <rect x="24" y="24" width="412" height="248" rx="6" fill="none" stroke="#9E332E" stroke-width="2" stroke-dasharray="7 5" opacity="0.55"/>
            <text x="42" y="44" fill="#9E332E" font-size="10.5" font-weight="800">ขอบเขตพื้นที่ซุ้ม (จำกัด)</text>

            <!-- Wet Floor Puddle -->
            <ellipse cx="146" cy="248" rx="88" ry="12" fill="#7B2824" opacity="0.16"/>

            <!-- Wobbling Dye Bucket + Splashing Drops -->
            <g class="why-bucket-wobble" transform="translate(86, 152)">
              <path d="M8 22 H84 L74 88 H18 Z" fill="#5C1D1A" stroke="#3B1A18" stroke-width="2.5"/>
              <ellipse cx="46" cy="22" rx="38" ry="8" fill="#7B2824" stroke="#3B1A18" stroke-width="2"/>
              <path d="M16 22 Q46 30 76 22" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.7"/>
              <text x="46" y="62" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">ถังน้ำย้อม</text>
            </g>
            <!-- Water Splashes -->
            <circle class="why-splash-1" cx="176" cy="184" r="5" fill="#7B2824"/>
            <circle class="why-splash-2" cx="192" cy="196" r="4" fill="#9E332E"/>
            <circle class="why-splash-1" cx="72" cy="192" r="4" fill="#7B2824"/>

            <!-- Long Drying Rack Squeezing Against Right Side -->
            <g transform="translate(238, 74)">
              <line x1="0" y1="16" x2="174" y2="16" stroke="#5C1D1A" stroke-width="4" stroke-linecap="round"/>
              <line x1="12" y1="16" x2="12" y2="170" stroke="#5C1D1A" stroke-width="3.5"/>
              <line x1="162" y1="16" x2="162" y2="170" stroke="#5C1D1A" stroke-width="3.5"/>
              <!-- Hanging Wet Cloths Dripping -->
              <rect x="28" y="18" width="38" height="66" rx="3" fill="#7B2824" opacity="0.3" stroke="#7B2824" stroke-width="1.8"/>
              <rect x="76" y="18" width="38" height="66" rx="3" fill="#9E332E" opacity="0.3" stroke="#9E332E" stroke-width="1.8"/>
              <rect x="124" y="18" width="32" height="66" rx="3" fill="#7B2824" opacity="0.25" stroke="#7B2824" stroke-width="1.8"/>
              <circle class="illus-drop" cx="47" cy="92" r="3.5" fill="#7B2824"/>
              <circle class="illus-drop" style="animation-delay:0.7s;" cx="95" cy="94" r="3.5" fill="#9E332E"/>
              <text x="87" y="122" text-anchor="middle" fill="#7F4C49" font-size="10.5" font-weight="800">ราวตากผ้ากินพื้นที่</text>
            </g>

            <!-- Worried Character in Middle with Animated Sweat Drop -->
            <g transform="translate(186, 126)">
              <path d="M12 52 Q36 44 60 52 L66 116 H6 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.2"/>
              <rect x="10" y="76" width="52" height="14" rx="2" fill="#7B2824"/>
              <circle cx="36" cy="26" r="20" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.2"/>
              <path d="M16 24 C16 6, 56 6, 56 24 C48 16, 24 16, 16 24 Z" fill="#3B1A18"/>
              <circle cx="29" cy="27" r="2.2" fill="#3B1A18"/>
              <circle cx="43" cy="27" r="2.2" fill="#3B1A18"/>
              <path d="M30 37 Q36 33 42 37" fill="none" stroke="#5C1D1A" stroke-width="2" stroke-linecap="round"/>
              <!-- Animated Sweat Drop -->
              <path class="why-sweat" d="M62 14 Q67 22 62 26 Q57 22 62 14 Z" fill="#9E332E"/>
            </g>

            <!-- Pulsing Crimson X Badge -->
            <g class="why-badge-pulse" transform="translate(384, 58)">
              <circle cx="0" cy="0" r="22" fill="#FFFFFF" stroke="#9E332E" stroke-width="3"/>
              <path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke="#9E332E" stroke-width="3.2" stroke-linecap="round"/>
            </g>
          </svg>

          <div class="story-step-bar">
            <div class="story-step-pill"><strong>1</strong> ปัญหาเดิม</div>
            <div class="story-step-pill" style="background: var(--indigo); color: #FFFFFF; border-color: var(--indigo);"><strong>2</strong> ลองคิดมัดย้อม</div>
            <div class="story-step-pill"><strong>3</strong> เลือก Kyo-Yuzen</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
          <div class="washi-card hinoki-accent" style="flex: 1;">
            <span class="step-number-pill muted">ขั้นที่ 2 / 3 • ตัดออก</span>
            <h3>ข้อจำกัดของกิจกรรมมัดย้อม (Shibori)</h3>
            <ul class="bullet-list" style="margin-top: 10px; gap: 10px;">
              <li>ต้องเตรียมอุปกรณ์จำนวนมาก ทั้งถังย้อม ถุงมือยาง ยางรัด และราวตากผ้า</li>
              <li>ต้องใช้พื้นที่กว้างกว่าขนาดซุ้มที่มีจริงภายในงาน</li>
              <li>จัดการน้ำย้อมและน้ำล้างหน้างานลำบาก เสี่ยงหกเลอะพื้นและเสื้อผ้าผู้ร่วมงาน</li>
            </ul>
          </div>

          <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
            ${ICONS.pin}
            <span>จึงต้องหาวิธีทำลายผ้าที่ใช้พื้นที่แค่โต๊ะเดียว สะอาด และไม่ต้องใช้น้ำเยอะ</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 7,
    section: 'Why Paint • Step 3/3',
    shortTitle: '7. ทางออก: เพนต์ผ้า',
    kicker: 'STORY 3 OF 3 • แนวทางที่เลือก',
    title: 'ขั้นที่ 3: ลงตัวที่การเพนต์ผ้าสไตล์ Kyo-Yuzen',
    jpSubtitle: '解決策 (โต๊ะเดียวจบ สะอาด คุมพื้นที่ง่าย และนำผ้ากลับไปใช้จริง)',
    speakerNotes:
      'สุดท้ายขั้นที่สาม เราเลยมาจบที่การเพนต์ผ้าที่ได้ไอเดียจากเคียว-ยูเซ็นของเกียวโตครับ ตามภาพในกรอบเลย ตั้งโต๊ะเดียวจบ สะอาด ไม่เลอะน้ำ คนมาร่วมงานได้นั่งลงสีเพลินๆ ใช้เวลาพอดี แล้วก็ได้ผ้าฝีมือตัวเองติดมือกลับไปใช้งานจริงด้วยครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">STORY 3 OF 3 • แนวทางที่เลือก</div>
        <h2 class="slide-title">ขั้นที่ 3: ลงตัวที่การเพนต์ผ้าสไตล์ Kyo-Yuzen</h2>
        <div class="slide-subtitle-jp">เคียว-ยูเซ็น (京友禅) งานเพนต์ลายผ้ากิโมโนเกียวโต ประยุกต์ลงโต๊ะเวิร์กชอปเดียว</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 22px;">
        <div class="motion-stage-card pattern-asanoha">
          <svg class="motion-svg" viewBox="0 0 460 296" aria-label="Story Scene 3: Clean Single-Table Kyo-Yuzen Painting">
            <rect width="460" height="296" fill="#FAF8F5"/>
            <line x1="0" y1="246" x2="460" y2="246" stroke="#DDD4C8" stroke-width="2"/>
            <rect x="0" y="246" width="460" height="50" fill="#EFEAE3"/>

            <!-- Clean Single Workshop Table -->
            <rect x="54" y="182" width="218" height="14" rx="4" fill="#8C5B38" stroke="#5C1D1A" stroke-width="2.2"/>
            <rect x="70" y="196" width="10" height="50" fill="#5C1D1A"/>
            <rect x="246" y="196" width="10" height="50" fill="#5C1D1A"/>

            <!-- White 50x50cm Cloth on Table with Blooming Motif -->
            <rect x="92" y="106" width="136" height="78" rx="4" fill="#FFFFFF" stroke="#7B2824" stroke-width="2"/>
            <g class="why-kyo-bloom">
              <circle cx="160" cy="145" r="24" fill="#7B2824" opacity="0.12"/>
              <circle cx="160" cy="130" r="8" fill="#7B2824"/>
              <circle cx="174" cy="141" r="8" fill="#9E332E"/>
              <circle cx="168" cy="157" r="8" fill="#7B2824"/>
              <circle cx="152" cy="157" r="8" fill="#9E332E"/>
              <circle cx="146" cy="141" r="8" fill="#7B2824"/>
              <circle cx="160" cy="145" r="7" fill="#B89552"/>
            </g>

            <!-- Painting Brush Gliding Cleanly -->
            <g class="why-kyo-brush">
              <path d="M168 136 L224 88 L232 96 L176 144 Z" fill="#8C5B38" stroke="#5C1D1A" stroke-width="1.6"/>
              <path d="M156 146 Q164 136 174 142 Q166 152 156 146 Z" fill="#7B2824"/>
            </g>

            <!-- Compact Clean Paint Pots -->
            <rect x="234" y="164" width="14" height="18" rx="2" fill="#7B2824"/>
            <rect x="252" y="164" width="14" height="18" rx="2" fill="#B89552"/>

            <!-- Happy Visitor Holding Finished Painted Furoshiki on Right -->
            <g transform="translate(300, 102)">
              <ellipse cx="52" cy="146" rx="34" ry="7" fill="#5C1D1A" opacity="0.14"/>
              <path d="M22 58 Q52 48 82 58 L90 142 H14 Z" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="2.4"/>
              <rect x="20" y="92" width="64" height="16" rx="2" fill="#7B2824"/>
              <line x1="20" y1="100" x2="84" y2="100" stroke="#B89552" stroke-width="2"/>
              <circle cx="52" cy="28" r="22" fill="#F7DEC8" stroke="#5C1D1A" stroke-width="2.4"/>
              <path d="M30 26 C30 6, 74 6, 74 26 C64 16, 40 16, 30 26 Z" fill="#3B1A18"/>
              <path d="M40 28 Q44 24 48 28" fill="none" stroke="#3B1A18" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M56 28 Q60 24 64 28" fill="none" stroke="#3B1A18" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M46 37 Q52 43 58 37" fill="none" stroke="#5C1D1A" stroke-width="2" stroke-linecap="round"/>

              <!-- Held Painted Furoshiki Bundle Gently Lifting -->
              <g class="why-kyo-lift" transform="translate(24, 62)">
                <path d="M6 34 Q6 14 28 12 Q50 14 50 34 Q48 52 28 54 Q8 52 6 34 Z" fill="#7B2824" stroke="#FFFFFF" stroke-width="2"/>
                <path d="M28 14 C18 0, 6 4, 14 16 Z" fill="#5C1D1A"/>
                <path d="M28 14 C38 0, 50 4, 42 16 Z" fill="#5C1D1A"/>
                <circle cx="28" cy="14" r="5" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.8"/>
              </g>
            </g>

            <!-- Crisp Gold Check Badge -->
            <g class="why-badge-pulse" transform="translate(68, 56)">
              <circle cx="0" cy="0" r="22" fill="#7B2824" stroke="#B89552" stroke-width="2.5"/>
              <path d="M-8 1 L-2 7 L10 -6" fill="none" stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          </svg>

          <div class="story-step-bar">
            <div class="story-step-pill"><strong>1</strong> ปัญหาเดิม</div>
            <div class="story-step-pill"><strong>2</strong> ลองคิดมัดย้อม</div>
            <div class="story-step-pill" style="background: var(--indigo); color: #FFFFFF; border-color: var(--indigo);"><strong>3</strong> เลือก Kyo-Yuzen</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
          <div class="washi-card highlight-box" style="flex: 1;">
            <span class="step-number-pill">ขั้นที่ 3 / 3 • แนวทางที่เลือก</span>
            <h3>เพนต์ผ้าสไตล์เคียว-ยูเซ็น (京友禅)</h3>
            <ul class="bullet-list" style="margin-top: 10px; gap: 10px;">
              <li>ได้ไอเดียจากศิลปะการเพนต์และย้อมลายผ้ากิโมโนของเกียวโต</li>
              <li>จัดบนโต๊ะเดียวจบ สะอาด ไม่ต้องใช้น้ำเยอะ คุมพื้นที่ในซุ้มได้ง่าย</li>
              <li>ผู้ร่วมงานได้ลงมือสร้างลายเองพอดีเวลา และนำผ้ากลับไปใช้งานได้จริง</li>
            </ul>
          </div>

          <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
            ${ICONS.bulb}
            <span>แก้ปัญหาได้ครบทั้งเรื่องเวลา พื้นที่ และความประทับใจ พร้อมต่อยอดไปฝึกห่อผ้าได้ทันที</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 8,
    section: 'Activity 1: Painting',
    shortTitle: '8. กิจกรรมเพนต์ผ้า',
    kicker: 'ACTIVITY 1: KYO-YUZEN FABRIC PAINTING',
    title: 'กิจกรรมที่ 1: เวิร์กชอปเพนต์ผ้า 50 × 50 ซม.',
    jpSubtitle: '京友禅風ペイント体験 (วางสเตนซิล ลงสี และตัดเส้นง่ายๆ บนโต๊ะเดียว)',
    speakerNotes:
      'มาดูขั้นตอนกิจกรรมแรกคือการเพนต์ผ้ากันครับ ตามแอนิเมชันทางซ้ายเลย เริ่มจากวางแผ่นสเตนซิลลายไทย-ญี่ปุ่นลงบนผ้าฝ้ายขนาด 50 คูณ 50 เซนติเมตร จากนั้นใช้พู่กันแตะสีเพนต์ผ้าลงสีตามช่อง แล้วยกแผ่นออกใช้ปากกาเพนต์ผ้าตัดเส้นหรือเขียนชื่อตัวเองเพิ่มครับ คนที่ไม่ถนัดวาดรูปก็ทำออกมาสวยได้สบายๆ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 14px;">
        <div class="slide-kicker">ACTIVITY 1: KYO-YUZEN FABRIC PAINTING</div>
        <h2 class="slide-title">กิจกรรมที่ 1: เวิร์กชอปเพนต์ผ้า 50 × 50 ซม.</h2>
        <div class="slide-subtitle-jp">วางแผ่นสเตนซิล ลงสีสไตล์เคียว-ยูเซ็น แล้วตัดเส้นรับกลับบ้าน</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 22px;">
        <div class="motion-stage-card pattern-shippou">
          <svg class="motion-svg" viewBox="0 0 460 300" aria-label="Animated Kyo-Yuzen Fabric Painting Demo">
            <!-- Workshop Table Backdrop -->
            <rect width="460" height="300" fill="#F4EFE9"/>
            <!-- Protective Board Underneath -->
            <rect x="88" y="20" width="284" height="252" rx="6" fill="#E8E3DC" stroke="#CBBFA8" stroke-width="1.5"/>

            <!-- 50x50cm Cotton Cloth -->
            <rect x="114" y="34" width="232" height="224" rx="4" fill="#FFFFFF" stroke="#7B2824" stroke-width="2"/>
            <rect x="122" y="42" width="216" height="208" rx="2" fill="none" stroke="#B89552" stroke-width="1" stroke-dasharray="4 3" opacity="0.65"/>
            <text x="230" y="244" text-anchor="middle" fill="#7F4C49" font-size="10.5" font-weight="800">ผ้าฝ้าย 50 × 50 ซม.</text>

            <!-- Blooming Kyo-Yuzen Floral & Kanok Color Fill -->
            <g class="paint-motif-fill">
              <circle cx="230" cy="142" r="52" fill="#7B2824" opacity="0.1"/>
              <!-- 8-point Thai-Japanese Blossom Petals -->
              <ellipse cx="230" cy="108" rx="13" ry="24" fill="#7B2824" opacity="0.88"/>
              <ellipse cx="230" cy="176" rx="13" ry="24" fill="#7B2824" opacity="0.88"/>
              <ellipse cx="196" cy="142" rx="24" ry="13" fill="#7B2824" opacity="0.88"/>
              <ellipse cx="264" cy="142" rx="24" ry="13" fill="#7B2824" opacity="0.88"/>
              <ellipse cx="206" cy="118" rx="11" ry="20" transform="rotate(-45 206 118)" fill="#9E332E" opacity="0.78"/>
              <ellipse cx="254" cy="118" rx="11" ry="20" transform="rotate(45 254 118)" fill="#9E332E" opacity="0.78"/>
              <ellipse cx="206" cy="166" rx="11" ry="20" transform="rotate(45 206 166)" fill="#9E332E" opacity="0.78"/>
              <ellipse cx="254" cy="166" rx="11" ry="20" transform="rotate(-45 254 166)" fill="#9E332E" opacity="0.78"/>
              <circle cx="230" cy="142" r="14" fill="#B89552"/>
              <circle cx="230" cy="142" r="6" fill="#FFFFFF"/>
            </g>

            <!-- Fabric Pen Draw-On Outline -->
            <g fill="none" stroke="#5C1D1A" stroke-width="2" stroke-linecap="round">
              <circle class="paint-outline" cx="230" cy="142" r="56" stroke-dasharray="352"/>
              <path class="paint-outline" d="M230 72 L244 128 L300 142 L244 156 L230 212 L216 156 L160 142 L216 128 Z"/>
            </g>

            <!-- Translucent Stencil Sheet (Phase 1 -> lifts off in Phase 3) -->
            <g class="paint-stencil">
              <rect x="148" y="64" width="164" height="156" rx="6" fill="rgba(255, 255, 255, 0.72)" stroke="#B89552" stroke-width="2" stroke-dasharray="6 3"/>
              <circle cx="230" cy="142" r="46" fill="none" stroke="#7B2824" stroke-width="1.5" stroke-dasharray="4 3"/>
              <text x="230" y="80" text-anchor="middle" fill="#7B2824" font-size="10" font-weight="800">STENCIL GUIDE</text>
            </g>

            <!-- Animated Painting Brush (Phase 2) -->
            <g class="paint-brush">
              <path d="M238 134 L318 66 L328 76 L248 144 Z" fill="#8C5B38" stroke="#5C1D1A" stroke-width="1.6"/>
              <path d="M226 146 L238 134 L248 144 L232 152 Z" fill="#D6C6B4" stroke="#5C1D1A" stroke-width="1.4"/>
              <path d="M214 156 Q220 144 232 152 Q222 162 214 156 Z" fill="#7B2824"/>
            </g>

            <!-- Animated Fabric Pen (Phase 3) -->
            <g class="paint-pen">
              <rect x="242" y="138" width="96" height="14" rx="4" transform="rotate(-32 242 138)" fill="#5C1D1A"/>
              <polygon points="228,150 244,137 251,148" fill="#FFFFFF" stroke="#5C1D1A" stroke-width="1.4"/>
              <circle cx="228" cy="150" r="2.5" fill="#5C1D1A"/>
            </g>

            <!-- Subtle Finish Accent Dots (Phase 4) -->
            <g class="paint-sparkle" fill="#B89552">
              <path d="M150 74 L154 82 L162 86 L154 90 L150 98 L146 90 L138 86 L146 82 Z"/>
              <path d="M312 184 L315 190 L321 193 L315 196 L312 202 L309 196 L303 193 L309 190 Z"/>
            </g>

            <!-- Mini Paint Palette on Left Edge -->
            <g transform="translate(22, 184)">
              <rect width="46" height="82" rx="6" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.5"/>
              <circle cx="23" cy="18" r="9" fill="#7B2824"/>
              <circle cx="23" cy="41" r="9" fill="#9E332E"/>
              <circle cx="23" cy="64" r="9" fill="#B89552"/>
            </g>
          </svg>

          <div class="story-step-bar">
            <div class="story-step-pill paint-step-1"><strong>1</strong> วางแผ่นสเตนซิล</div>
            <div class="story-step-pill paint-step-2"><strong>2</strong> ลงสีเพนต์ผ้า</div>
            <div class="story-step-pill paint-step-3"><strong>3</strong> ตัดเส้นพร้อมใช้</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
          <div class="story-beat-list">
            <div class="story-beat-item">
              <span class="story-beat-num">1</span>
              <div class="story-beat-body">
                <strong>เลือกลายและวางแผ่นสเตนซิล</strong>
                มีลายไกด์ไทย-ญี่ปุ่นให้เลือกวางทาบลงบนผ้าฝ้าย 50 × 50 ซม. คนไม่ถนัดวาดรูปก็ทำได้ง่าย
              </div>
            </div>
            <div class="story-beat-item">
              <span class="story-beat-num">2</span>
              <div class="story-beat-body">
                <strong>ลงสีเพนต์ผ้าสไตล์ Kyo-Yuzen</strong>
                ใช้สีเพนต์ผ้าโทนคราม แดงชาด ทอง และสีอื่นๆ ระบายหรือแตะสีตามช่องลาย
              </div>
            </div>
            <div class="story-beat-item">
              <span class="story-beat-num">3</span>
              <div class="story-beat-body">
                <strong>ตัดเส้นหรือเขียนชื่อด้วยปากกาเพนต์ผ้า</strong>
                ยกแผ่นสเตนซิลออก เก็บรายละเอียดเส้นให้คม เป่าแห้งแล้วนำกลับบ้านได้จริง
              </div>
            </div>
          </div>

          <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
            ${ICONS.brush}
            <span>รองใต้ผ้าด้วยกระดาษแข็งหรือฟิวเจอร์บอร์ดทุกที่นั่ง โต๊ะสะอาดไม่เลอะสี</span>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 9,
    section: 'Activity 2: Folding',
    shortTitle: '9. กิจกรรมสอนห่อผ้า',
    kicker: 'ACTIVITY 2: FUROSHIKI WRAPPING',
    title: 'กิจกรรมที่ 2: สอนห่อผ้าฟุโรชิกิพื้นฐาน',
    jpSubtitle: '風呂敷の包み方体験 (เข้าร่วมฟรี รอบละ 5-10 นาที)',
    speakerNotes:
      'ส่วนกิจกรรมที่สองคือสอนห่อผ้าฟุโรชิกิครับ ยังคงเปิดให้ทุกคนแวะเข้ามาลองฟรีเหมือนทุกปี ใช้เวลาแค่รอบละ 5 ถึง 10 นาที ดูตามแอนิเมชันการพับทางซ้ายได้เลยครับ วางของตรงกลางผ้า พับมุมล่างกับบนเข้าหากัน แล้วยกมุมซ้ายขวามาผูกปมสองชั้นด้านบน เอาไปประยุกต์ห่อกล่องเบนโตะ ห่อขวดน้ำ หรือผูกเป็นกระเป๋าผ้าได้เลยครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 12px;">
        <div class="slide-kicker">ACTIVITY 2: FUROSHIKI WRAPPING</div>
        <h2 class="slide-title">กิจกรรมที่ 2: สอนห่อผ้าฟุโรชิกิพื้นฐาน</h2>
        <div class="slide-subtitle-jp">แวะฝึกห่อได้ฟรีรอบละ 5-10 นาที ใช้ผ้าที่เพนต์เองหรือผ้าตัวอย่างลองห่อต่อได้เลย</div>
      </div>

      <div class="grid-2" style="align-items: stretch; gap: 20px;">
        <div class="motion-stage-card pattern-asanoha">
          <svg class="motion-svg" viewBox="0 0 460 286" aria-label="Animated Furoshiki Cloth Folding Demo">
            <rect width="460" height="286" fill="#FAF8F5"/>

            <!-- Base Square Diamond Cloth -->
            <polygon points="230,26 364,146 230,266 96,146" fill="#E8D8D2" stroke="#7B2824" stroke-width="1.8" stroke-dasharray="5 3"/>

            <!-- Fold Guide Arrows (Phase 1) -->
            <g class="fold-guides" stroke="#B89552" stroke-width="1.8" stroke-dasharray="4 3" fill="none">
              <line x1="230" y1="246" x2="230" y2="188"/>
              <line x1="230" y1="46" x2="230" y2="104"/>
              <line x1="116" y1="146" x2="174" y2="146"/>
              <line x1="344" y1="146" x2="286" y2="146"/>
            </g>

            <!-- Center Bento Box -->
            <rect x="180" y="114" width="100" height="64" rx="8" fill="#5C1D1A" stroke="#B89552" stroke-width="2"/>
            <line x1="184" y1="138" x2="276" y2="138" stroke="#B89552" stroke-width="1.5" opacity="0.7"/>
            <text x="230" y="159" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="800">BENTO</text>

            <!-- Phase 2A: Bottom Corner Folding Up -->
            <g class="fold-flap-bottom">
              <polygon points="180,178 280,178 230,262" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.8"/>
            </g>

            <!-- Phase 2B: Top Corner Folding Down -->
            <g class="fold-flap-top">
              <polygon points="180,114 280,114 230,30" fill="#8F302B" stroke="#FFFFFF" stroke-width="1.8"/>
            </g>

            <!-- Phase 3A: Left Wing Sweeping In -->
            <g class="fold-wing-left">
              <polygon points="180,114 180,178 98,146" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.8"/>
            </g>

            <!-- Phase 3B: Right Wing Sweeping In -->
            <g class="fold-wing-right">
              <polygon points="280,114 280,178 362,146" fill="#7B2824" stroke="#FFFFFF" stroke-width="1.8"/>
            </g>

            <!-- Phase 4: Tied Ma-musubi Knot on Top -->
            <g class="fold-knot">
              <path d="M180 120 Q230 144 280 120" fill="none" stroke="#F5E6C8" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M230 116 C204 82, 174 90, 188 118 C196 130, 218 126, 230 116 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="2"/>
              <path d="M230 116 C256 82, 286 90, 272 118 C264 130, 242 126, 230 116 Z" fill="#5C1D1A" stroke="#FFFFFF" stroke-width="2"/>
              <ellipse cx="230" cy="117" rx="13" ry="9" fill="#FFFFFF" stroke="#7B2824" stroke-width="2.2"/>
            </g>
          </svg>

          <div class="story-step-bar steps-4">
            <div class="story-step-pill fold-step-1"><strong>1</strong> วางของกลางผ้า</div>
            <div class="story-step-pill fold-step-2"><strong>2</strong> พับมุมล่าง-บน</div>
            <div class="story-step-pill fold-step-3"><strong>3</strong> ยกมุมซ้าย-ขวา</div>
            <div class="story-step-pill fold-step-4"><strong>4</strong> ผูกปมสองชั้น</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; justify-content: space-between; gap: 12px;">
          <div class="washi-card indigo-accent" style="padding: 16px 20px;">
            <span class="step-number-pill indigo">3 แบบยอดนิยมที่สอนในซุ้ม</span>
            <div class="wrap-mini-grid" style="margin-top: 6px;">
              <div class="wrap-mini-chip">
                <svg viewBox="0 0 70 58" width="60" height="50" aria-hidden="true">
                  <rect x="8" y="22" width="54" height="28" rx="5" fill="#7B2824"/>
                  <path d="M35 22 C22 8, 12 14, 24 24 Z" fill="#9E332E"/>
                  <path d="M35 22 C48 8, 58 14, 46 24 Z" fill="#9E332E"/>
                </svg>
                <span>ห่อกล่องเบนโตะ</span>
              </div>
              <div class="wrap-mini-chip">
                <svg viewBox="0 0 70 58" width="60" height="50" aria-hidden="true">
                  <rect x="22" y="22" width="26" height="30" rx="6" fill="#9E332E"/>
                  <path d="M27 22 L30 10 H40 L43 22 Z" fill="#7B2824"/>
                  <circle cx="35" cy="10" r="4" fill="#B89552"/>
                </svg>
                <span>ห่อขวดน้ำ</span>
              </div>
              <div class="wrap-mini-chip">
                <svg viewBox="0 0 70 58" width="60" height="50" aria-hidden="true">
                  <path d="M15 26 Q15 52 35 52 Q55 52 55 26 Z" fill="#5C1D1A"/>
                  <path d="M23 26 C23 10, 47 10, 47 26" fill="none" stroke="#7B2824" stroke-width="4" stroke-linecap="round"/>
                </svg>
                <span>ทำกระเป๋าผ้า</span>
              </div>
            </div>
          </div>

          <div class="washi-card akane-accent" style="padding: 16px 20px;">
            <h3 style="margin-bottom: 6px;">ลำดับกิจกรรมทั้งหมดในซุ้ม</h3>
            <ul class="bullet-list" style="gap: 6px;">
              <li style="font-size: 14px;">เดินดูมุมโรงอาบน้ำ Sento และผ้าตัวอย่างลายไทย-ญี่ปุ่น</li>
              <li style="font-size: 14px;">เพนต์ผ้าฝ้าย 50 × 50 ซม. หรือข้ามมาฝึกห่อผ้าฟรีได้ทันที</li>
              <li style="font-size: 14px;">ทดลองห่อด้วยผ้าที่เพนต์เองหรือผ้าตัวอย่างของซุ้มแล้วรับกลับบ้าน</li>
            </ul>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 10,
    section: 'Budget Part 1',
    shortTitle: '10. งบผ้าและสี',
    kicker: 'ESTIMATED COST: PART 1',
    title: 'งบประมาณส่วนที่ 1: ผ้าและสีเพนต์ผ้า',
    jpSubtitle: 'ราคาผ้าฝ้ายขนาด 50 × 50 ซม. และสีเพนต์ผ้าสำหรับจัดเวิร์กชอป',
    speakerNotes:
      'ส่วนเรื่องงบประมาณ มาดูหมวดผ้ากับสีก่อนครับ ผ้าฝ้ายหน้ากว้างราว 110 เซนติเมตร ราคาอยู่ที่ประมาณ 35 ถึง 100 บาทต่อเมตร หนึ่งเมตรตัดขนาด 50 คูณ 50 ได้ 4 ผืนพอดี ตกผืนละประมาณ 9 ถึง 25 บาทครับ ส่วนสีเพนต์ผ้ามีให้เลือกทั้งขวดเดี่ยว 65 ถึง 115 บาทสำหรับสีหลักที่ใช้เยอะ กับแบบเซ็ต 6 สีหรือ 12 สีไว้แบ่งวางตามโต๊ะครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 16px;">
        <div class="slide-kicker">ESTIMATED COST: PART 1</div>
        <h2 class="slide-title">งบประมาณส่วนที่ 1: ผ้าและสีเพนต์ผ้า</h2>
        <div class="slide-subtitle-jp">ราคาผ้าฝ้ายขนาด 50 × 50 ซม. และสีเพนต์ผ้าสำหรับจัดเวิร์กชอป</div>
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
              <td><span class="price-tag">35-100 บ./เมตร</span></td>
              <td>หน้ากว้าง ~110 ซม. <strong>ตัดได้ 4 ผืน/เมตร</strong> (ตกผืนละ ~9-25 บาท)</td>
            </tr>
            <tr>
              <td><strong>สีเพนต์ผ้า (ขวดเดี่ยว)</strong><br/><span style="font-size:12.5px; color:var(--sumi-muted);">60-75 มล.</span></td>
              <td><span class="price-tag">65-115 บ./ขวด</span></td>
              <td>ซื้อแยกสำหรับสีหลักที่ใช้เยอะ เช่น คราม แดงชาด ขาว ทอง</td>
            </tr>
            <tr>
              <td><strong>สีเพนต์ผ้า (เซ็ต 6 สี)</strong><br/><span style="font-size:12.5px; color:var(--sumi-muted);">ขวดละ 20 มล.</span></td>
              <td><span class="price-tag">175-180 บ./กล่อง</span></td>
              <td>ได้หลายสีในกล่องเดียว แบ่งวางตามโต๊ะสะดวก</td>
            </tr>
            <tr>
              <td><strong>สีเพนต์ผ้า (เซ็ต 12 สี)</strong><br/><span style="font-size:12.5px; color:var(--sumi-muted);">หลอดละ 12 มล.</span></td>
              <td><span class="price-tag">130-270 บ./กล่อง</span></td>
              <td>มีเฉดสีให้ผสมและเก็บรายละเอียดเพิ่มมากขึ้น</td>
            </tr>
          </tbody>
        </table>

        <div class="diagram-card pattern-asanoha">
          <div class="diagram-card-title">ผังตัดผ้า 1 เมตร (หน้ากว้าง ~110 ซม.)</div>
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

            <!-- Animated Cutting Guide Lines -->
            <line class="illus-cut-line" x1="110" y1="16" x2="110" y2="176" stroke="#B89552" stroke-width="2" stroke-dasharray="5 4"/>
            <line class="illus-cut-line" x1="20" y1="96" x2="200" y2="96" stroke="#B89552" stroke-width="2" stroke-dasharray="5 4"/>

            <text x="110" y="198" text-anchor="middle" fill="#7B2824" font-size="11.5" font-weight="800">ตัดได้ 4 ผืน/เมตร (~9-25 บ./ผืน)</text>
          </svg>
        </div>
      </div>

      <div class="note-banner pattern-shippou" style="margin-top: 12px;">
        ${ICONS.pin}
        <span>เพราะผ้า 1 เมตรตัดได้ 4 ผืน ถ้าตั้งเป้าไว้ 60 ผืนก็ซื้อผ้าแค่ 15 เมตร ช่วยคุมงบต่อหัวให้อยู่ในระดับต่ำได้ง่าย</span>
      </div>
    `
  },
  {
    id: 11,
    section: 'Budget Part 2',
    shortTitle: '11. ปากกาและสเตนซิล',
    kicker: 'ESTIMATED COST: PART 2',
    title: 'งบประมาณส่วนที่ 2: ปากกาและแผ่นสเตนซิล',
    jpSubtitle: 'อุปกรณ์ตัดเส้น เขียนชื่อ และแม่พิมพ์ลาย (ปรับเพิ่มลดได้ตามงบ)',
    speakerNotes:
      'ถัดมาเป็นปากกาเพนต์ผ้ากับแผ่นสเตนซิลครับ ปากกาเอาไว้ตัดเส้นหรือเขียนชื่อลงผ้า ถ้าเอาเส้นคมชัดติดทนก็ใช้ Sakura Pen-Touch หรือ Artline แท่งละ 48 ถึง 75 บาท หรือถ้าอยากเซฟงบลงเกือบครึ่งก็ใช้ Monami แท่งละ 25 ถึง 35 บาทได้ครับ ส่วนแผ่นสเตนซิลทำจากแผ่นใส PP ยกแพ็คจะตกแค่แผ่นละ 2 ถึง 4 บาท หรือถ้าอยากได้แบบหนาใช้ซ้ำได้หลายรอบก็เลือกอะซิเตท 400 ไมครอนครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 16px;">
        <div class="slide-kicker">ESTIMATED COST: PART 2</div>
        <h2 class="slide-title">งบประมาณส่วนที่ 2: ปากกาและแผ่นสเตนซิล</h2>
        <div class="slide-subtitle-jp">อุปกรณ์ตัดเส้น เขียนชื่อ และแม่พิมพ์ลาย (ปรับเพิ่มลดได้ตามงบ)</div>
      </div>

      <div class="grid-2">
        <div class="washi-card indigo-accent" style="padding: 20px 22px;">
          <div class="card-illus" style="height: 80px;">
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
              <strong>Sakura Pen-Touch / Artline (หัว 1.0-2.0 มม.)</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">48-75 บาท / ด้าม</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">แนะนำสีดำกับน้ำเงินอย่างละ 3-4 ด้าม เส้นคมและติดทน</span>
            </li>
            <li>
              <strong>Monami Fabric Marker (ตัวเลือกประหยัด)</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">25-35 บาท / ด้าม</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">ลดงบลงได้เกือบครึ่ง เหมาะเวลาต้องซื้อหลายด้ามไว้แจกทุกโต๊ะ</span>
            </li>
          </ul>
        </div>

        <div class="washi-card akane-accent" style="padding: 20px 22px;">
          <div class="card-illus" style="height: 80px;">
            <svg viewBox="0 0 280 74" width="260" height="70" aria-label="Stencil Sheet Illustration">
              <rect x="34" y="10" width="94" height="54" rx="5" fill="#FFFFFF" stroke="#7B2824" stroke-width="1.8"/>
              <path d="M81 18 L89 31 L103 37 L89 43 L81 56 L73 43 L59 37 L73 31 Z" fill="none" stroke="#9E332E" stroke-width="1.8" stroke-dasharray="3 2"/>
              <rect x="150" y="10" width="94" height="54" rx="5" fill="#FFFFFF" stroke="#7F4C49" stroke-width="1.8"/>
              <circle cx="197" cy="37" r="15" fill="none" stroke="#7B2824" stroke-width="1.6" stroke-dasharray="3 2"/>
              <circle cx="197" cy="37" r="6" fill="#9E332E" opacity="0.8"/>
            </svg>
          </div>
          <h3>แผ่นทำสเตนซิล (ตัวเลือกเสริม)</h3>
          <ul class="bullet-list" style="margin-top: 8px; gap: 8px;">
            <li>
              <strong>แผ่นใส PP / ปกสันรูด (140-200 ไมครอน)</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">ปลีก 10-15 บาท / แผ่น (A4)</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">ซื้อยกแพ็ค 50-100 แผ่น ราคา 120-200 บาท ตกแผ่นละ <strong>2-4 บาท</strong></span>
            </li>
            <li>
              <strong>แผ่นอะซิเตทใสหนา (400 ไมครอน)</strong><br/>
              <span class="price-tag" style="margin: 3px 0;">15-36 บาท / แผ่น</span><br/>
              <span style="font-size: 13px; color: var(--sumi-muted);">เนื้อหนา ล้างสีออกแล้วนำกลับมาใช้ซ้ำได้หลายสิบรอบ</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="pattern-shippou" aria-hidden="true" style="height: 7px; margin: 10px 0 8px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--border-washi);"></div>

      <div class="note-banner pattern-seigaiha" style="margin-top: 0;">
        ${ICONS.brush}
        <span>อุปกรณ์จุกจิกที่ต้องเผื่องบเพิ่ม: พู่กัน จานสี แก้วน้ำล้างพู่กัน และกระดาษแข็งหรือฟิวเจอร์บอร์ดรองใต้ผ้ากันสีซึมเลอะโต๊ะ</span>
      </div>
    `
  },
  {
    id: 12,
    section: 'Cost Recovery',
    shortTitle: '12. คำนวณงบประมาณ',
    kicker: 'COST RECOVERY & BUDGET SIMULATOR',
    title: 'ลองคำนวณงบและค่าเข้าร่วม',
    jpSubtitle: 'สอนห่อผ้าฟรีเหมือนทุกปี ส่วนเวิร์กชอปเพนต์ผ้าลองปรับตัวเลขดูต้นทุนจริงตรงนี้ได้เลย',
    speakerNotes:
      'เรื่องค่าใช้จ่าย ฝั่งสอนห่อผ้าเรายังเปิดฟรีเหมือนทุกปีครับ ส่วนฝั่งเพนต์ผ้าเราจะเก็บค่าวัสดุเล็กน้อยต่อผืน ในสไลด์นี้กดแก้ตัวเลขลองคำนวณกันสดๆ ได้เลย ทั้งจำนวนผืน ราคาผ้า ค่าสีกับอุปกรณ์ แล้วก็ราคาที่คิดว่าจะเก็บ ระบบจะคำนวณเมตรผ้า ต้นทุนเฉลี่ยต่อผืน กับจุดคุ้มทุนให้ดูทันทีครับ',
    render: () => `
      <div class="slide-header" style="margin-bottom: 12px;">
        <div class="slide-kicker">COST RECOVERY & BUDGET SIMULATOR</div>
        <h2 class="slide-title">ลองคำนวณงบและค่าเข้าร่วม</h2>
        <div class="slide-subtitle-jp">สอนห่อผ้าฟรีเหมือนทุกปี ส่วนเวิร์กชอปเพนต์ผ้าลองปรับตัวเลขดูต้นทุนจริงตรงนี้ได้เลย</div>
      </div>

      <div class="calc-grid">
        <div class="washi-card indigo-accent" style="padding: 18px 20px;">
          <span class="step-number-pill indigo">กรอกข้อมูลสมมุติ (ปรับค่าได้)</span>
          <div class="calc-form-row">
            <label for="calcQty">จำนวนเป้าหมายผู้เพนต์ผ้า (ผืน)</label>
            <input type="number" id="calcQty" class="calc-input" value="60" min="1" step="5" oninput="window.recalcBudget()" />
          </div>
          <div class="calc-form-row">
            <label for="calcClothPrice">ราคาผ้าฝ้าย (บาท / เมตร, ตัดได้ 4 ผืน)</label>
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
        <span>ตัวเลขชุดนี้ตั้งไว้เป็นตัวอย่างสำหรับคุยแผนในที่ประชุม กดปรับตามราคาผ้าหรืองบจริงได้ทันที</span>
      </div>
    `
  },
  {
    id: 13,
    section: 'Zero-Cost Alternative',
    shortTitle: '13. ทางเลือกงบ 0 บาท',
    kicker: 'ZERO-COST DIGITAL ALTERNATIVE',
    title: 'ทางเลือกงบ 0 บาท: เว็บออกแบบผ้าฟุโรชิกิ',
    jpSubtitle: 'ใช้เป็นกิจกรรมหลักตอนงบจำกัด หรือวางเป็นจุดลองจัดลายก่อนเพนต์ผ้าจริงก็ได้',
    speakerNotes:
      'เผื่อกรณีที่งบประมาณจำกัด หรืออยากมีลูกเล่นเพิ่มในซุ้ม เรามีแผนสำรองที่ใช้งบ 0 บาทด้วยครับ คือทำเว็บเล็กๆ ให้คนร่วมงานลองเลือกสีพื้นกับจับคู่ลายผ้าไทย-ญี่ปุ่นบนมือถือหรือแท็บเล็ตได้เลย เสร็จแล้วเซฟรูปหรือแชร์ติดแฮชแท็กงาน Nihonsai CMRU 29 ได้ด้วย หรือจะเอาไว้วางให้คนลองจัดลายก่อนลงมือเพนต์ผ้าจริงก็ได้ครับ อย่างกล่องทางขวาตอนนี้ก็ลองกดเปลี่ยนสีกับลายดูได้เลย',
    render: () => `
      <div class="slide-header">
        <div class="slide-kicker">ZERO-COST DIGITAL ALTERNATIVE</div>
        <h2 class="slide-title">ทางเลือกงบ 0 บาท: เว็บออกแบบผ้าฟุโรชิกิ</h2>
        <div class="slide-subtitle-jp">ใช้เป็นกิจกรรมหลักตอนงบจำกัด หรือวางเป็นจุดลองจัดลายก่อนเพนต์ผ้าจริงก็ได้</div>
      </div>

      <div class="grid-2" style="align-items: center;">
        <div style="display: flex; flex-direction: column; gap: 16px;">
          <div class="washi-card indigo-accent">
            <h3 style="display:flex; align-items:center; gap:8px;">${ICONS.laptop} แนวคิด: เว็บเล็กๆ สำหรับลองออกแบบผ้า</h3>
            <p>
              ทำเว็บขนาดเล็กให้คนที่แวะมาซุ้มลองเลือกสีพื้นและวางลายผ้าไทย-ญี่ปุ่นบนหน้าจอแท็บเล็ตหรือมือถือของตัวเองได้ฟรี
            </p>
          </div>

          <div class="washi-card akane-accent">
            <h3 style="display:flex; align-items:center; gap:8px;">${ICONS.cloth} เอาไปใช้งานแบบไหนได้บ้าง</h3>
            <ul class="bullet-list">
              <li>ใช้งบ 0 บาท ไม่ต้องซื้อผ้าหรือสีเพิ่ม</li>
              <li>เซฟภาพลงเครื่องหรือแชร์ลงโซเชียลติดแฮชแท็ก <strong>Nihonsai CMRU 29</strong> ช่วยโปรโมตงานได้</li>
              <li>ใช้เป็นกิจกรรมหลักกรณีงบจำกัด หรือใช้ควบคู่เป็นจุดลองวางลายก่อนลงมือเพนต์ผ้าจริง</li>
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
    id: 14,
    section: 'Summary & Q&A',
    shortTitle: '14. สรุป & Q&A',
    kicker: 'SUMMARY & DISCUSSION',
    title: 'สรุปแผนฝ่ายฟุโรชิกิ & พูดคุยเพิ่มเติม',
    jpSubtitle: 'ภาพรวม 3 เรื่องหลักของซุ้ม และจุดที่เตรียมรับมือไว้แล้วหน้างาน',
    speakerNotes:
      'สรุปสั้นๆ ของฝ่ายฟุโรชิกิมี 3 เรื่องครับ หนึ่งคือแต่งซุ้มธีมโรงอาบน้ำ Sento ผสมลายผ้าไทย-ญี่ปุ่น สองคือเพิ่มเวิร์กชอปเพนต์ผ้า 50 คูณ 50 เซนติเมตรคู่กับสอนห่อผ้าฟรี และสามคือมีเว็บออกแบบผ้างบ 0 บาทไว้เป็นแผนสำรอง ส่วนเรื่องที่น่าจะมีคนถามคือสีแห้งใช้เวลาประมาณ 15 ถึง 30 นาที เรากะจะเตรียมไดร์เป่าผมกับถุงกระดาษหรือซองใสไว้ให้ถือกลับไม่เลอะ หรือให้ลองห่อด้วยผ้าตัวอย่างระหว่างรอครับ ใครมีคำถามหรืออยากปรับตรงไหนเสนอมาได้เลยครับ',
    render: () => `
      <div class="slide-header">
        <div class="slide-kicker">SUMMARY & DISCUSSION</div>
        <h2 class="slide-title">สรุปแผนฝ่ายฟุโรชิกิ &amp; พูดคุยเพิ่มเติม</h2>
        <div class="slide-subtitle-jp">ภาพรวม 3 เรื่องหลักของซุ้ม และจุดที่เตรียมรับมือไว้แล้วหน้างาน</div>
      </div>

      <div class="grid-3" style="margin-bottom: 10px;">
        <div class="washi-card indigo-accent">
          <div class="card-icon-badge">${ICONS.noren}</div>
          <h3>1. ซุ้มธีมโรงอาบน้ำ Sento</h3>
          <p>แต่งซุ้มจำลองห้องเปลี่ยนเสื้อผ้า Sento เพื่อเล่าที่มาของฟุโรชิกิ คู่กับผ้าลายไทย-ญี่ปุ่น</p>
        </div>
        <div class="washi-card akane-accent">
          <div class="card-icon-badge">${ICONS.brush}</div>
          <h3>2. เพนต์ผ้าคู่กับสอนห่อผ้า</h3>
          <p>เพิ่มเวิร์กชอปเพนต์ผ้า Kyo-Yuzen ขนาด 50×50 ซม. และยังคงสอนห่อผ้าฟรีเหมือนทุกปี</p>
        </div>
        <div class="washi-card hinoki-accent">
          <div class="card-icon-badge">${ICONS.laptop}</div>
          <h3>3. มีแผนรองรับตามงบ</h3>
          <p>ทำเว็บออกแบบผ้างบ 0 บาทไว้ใช้เป็นแผนสำรอง หรือให้คนลองจัดลายก่อนเพนต์จริง</p>
        </div>
      </div>

      <div class="pattern-seigaiha" aria-hidden="true" style="height: 7px; margin: 0 0 10px; border-top: 1px solid var(--gold-hairline); border-bottom: 1px solid var(--border-washi);"></div>

      <div class="washi-card pattern-asanoha" style="background-color: var(--washi-warm);">
        <h3 style="margin-bottom: 10px; display:flex; align-items:center; gap:8px;">
          ${ICONS.chat} เรื่องที่เตรียมรับมือไว้แล้ว (Q&amp;A)
        </h3>
        <div class="grid-2" style="gap: 16px;">
          <div style="font-size: 14.5px; line-height: 1.55;">
            <strong>1. เวลาสีแห้ง (15-30 นาที)</strong><br/>
            เตรียมไดร์เป่าผมไว้ช่วยเป่าให้แห้งไวขึ้น พร้อมถุงกระดาษหรือซองใสให้ถือกลับบ้านไม่เลอะ ระหว่างรอก็ให้ลองห่อผ้าตัวอย่างของซุ้มก่อนได้
          </div>
          <div style="font-size: 14.5px; line-height: 1.55;">
            <strong>2. อุปกรณ์ประกอบหน้างาน</strong><br/>
            เผื่องบสำหรับพู่กัน จานสี แก้วน้ำล้างพู่กัน และกระดาษแข็งหรือฟิวเจอร์บอร์ดไว้รองใต้ผ้ากันสีซึมเลอะโต๊ะ
          </div>
        </div>
      </div>
    `
  }
];
