'use client';
// Moving background for the first screen (behind the headline), drawn live on a <canvas> so it is
// sharp on every screen (phones, retina, 4K) instead of a scaled video. Decorative only (aria-hidden).
// Tickets fly into the OpsLifter hub, turn green and leave. A few carry readable labels (LABELS_*).
// Desktop (≥1024px) uses a 720px-tall design frame (hub at 70% across, shaded on the left for the headline);
// phones/tablets a 720×900 frame (hub on top). Colours follow the light/dark theme switch.
// Stops when off-screen or the tab is hidden; shows one still frame for prefers-reduced-motion.
// Before JS runs, the still poster in public/video/ shows (CSS background in intro-video.css).
import { useEffect, useRef } from 'react';

const LABELS_DESKTOP = ["VPN won't connect", 'Reset my password', 'Need access to SAP', 'Laptop is very slow', 'Outlook keeps crashing'];
const LABELS_PHONE = [...LABELS_DESKTOP, 'Printer not working'];
const TAU = Math.PI * 2, LOOP = 10; // seconds per loop
// Colours per theme (the header's sun/moon switch sets html[data-theme]).
const PAL = {
  // dark = "Mix 3": brighter navy, blue glow, faint dot grid; light tickets with an orange/green side stripe
  dark: { bg: '#0A0F24', bgRGB: '10,15,36', glowRGB: '70,110,255', glow: '.30', ring: [0.75, 0.55, 0.38], hub: '#1E2A55', hubLine: '#FF8C47', logoGlow: 'rgba(255,255,255,.10)', dots: 'rgba(142,176,255,.10)', card: 'rgba(255,255,255,.9)', cardLine: 'rgba(255,255,255,0)', cardA: 0.75, bar1: 'rgba(15,21,48,.35)', bar2: 'rgba(15,21,48,.2)', tag: 'rgba(255,255,255,.92)', tagText: '#0F1530', tagLine: false, stripe: true, shadow: 'rgba(70,110,255,.55)', checkInk: '#FFFFFF', logo: '/brand/opslifter-logo-light.png', shade: [0.95, 0.75, 0, 0], shadeP: [0.1, 0.3, 0.96] },
  light: { bg: '#F7F8FC', bgRGB: '247,248,252', glowRGB: '247,121,43', glow: '.16', hubLine: 'rgba(247,121,43,.8)', dots: '', cardA: 0.55, tagLine: true, stripe: false, ring: [0.55, 0.42, 0.3], hub: '#FFFFFF', card: '#FFFFFF', cardLine: 'rgba(15,21,48,.12)', bar1: 'rgba(15,21,48,.28)', bar2: 'rgba(15,21,48,.15)', tag: '#FFFFFF', tagText: '#0F1530', shadow: 'rgba(15,21,48,.16)', checkInk: '#FFFFFF', logo: '/brand/opslifter-logo.png', shade: [0.96, 0.85, 0.1, 0.15], shadeP: [0, 0.2, 0.96] },
};
const rnd = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

export default function HeroCanvas() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current; const x = c.getContext('2d');
    const wide = window.matchMedia('(min-width:1024px)');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    const logos = { dark: new Image(), light: new Image() }; logos.dark.src = PAL.dark.logo; logos.light.src = PAL.light.logo;
    const theme = () => (document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark');
    let font = 'Inter, "Segoe UI", Arial, sans-serif';
    let raf = 0, visible = true, cw = 0, ch = 0, dpr = 1;

    const size = () => {
      const r = c.getBoundingClientRect(); dpr = Math.min(window.devicePixelRatio || 1, 3);
      cw = r.width; ch = r.height; c.width = Math.round(cw * dpr); c.height = Math.round(ch * dpr);
    };

    function draw(t) {
      if (!cw || !ch) return;
      const PHONE = !wide.matches;
      const P = PAL[theme()], logo = logos[theme()];
      // desktop: fit the 720px-tall frame to the box height (nothing cut off top or bottom), width follows the box
      // phone: 720px-wide frame fitted to the box width
      const H = PHONE ? 900 : 720, s = PHONE ? cw / 720 : ch / 720, W = PHONE ? 720 : Math.max(1100, cw / s);
      // phone: the box shows only frame rows 50–583 (hub + its tickets), so the headline sits higher on the screen
      const ox = PHONE ? 0 : (cw - W * s) / 2, oy = PHONE ? -50 * s : 0;
      x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, cw, ch);
      x.fillStyle = P.bg; x.fillRect(0, 0, cw, ch);
      x.setTransform(dpr * s, 0, 0, dpr * s, dpr * ox, dpr * oy);
      const cx = PHONE ? W * 0.5 : W * 0.7, cy = PHONE ? H * 0.33 : H * 0.5, R = Math.min(W, H) * (PHONE ? 0.16 : 0.13);
      const ph = t / LOOP;

      // faint dot grid (dark theme), then glow + rotating dashed rings
      if (P.dots) { x.fillStyle = P.dots; x.beginPath(); for (let gx = 12; gx < W; gx += 28) for (let gy = 12; gy < H; gy += 28) { x.moveTo(gx + 1.2, gy); x.arc(gx, gy, 1.2, 0, TAU); } x.fill(); }
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, R * 4.2);
      g.addColorStop(0, `rgba(${P.glowRGB},${P.glow})`); g.addColorStop(1, `rgba(${P.glowRGB},0)`); x.fillStyle = g; x.fillRect(0, 0, W, H);
      [[1.9, 1], [2.9, -1], [3.9, 1]].forEach(([k, dir], i) => {
        x.save(); x.translate(cx, cy); x.rotate((dir * ph * TAU) / (i + 1)); x.setLineDash([6, 10]);
        x.strokeStyle = `rgba(247,121,43,${P.ring[i]})`; x.lineWidth = 1.6; x.beginPath(); x.arc(0, 0, R * k, 0, TAU); x.stroke(); x.restore();
      });

      // small blank tickets
      for (let i = 0; i < 9; i++) {
        const ang = rnd(i, 2) * TAU, life = (ph + rnd(i, 1)) % 1, far = R * (PHONE ? 3.6 : 4.6);
        let px, py, a, sc, check = false;
        if (life < 0.55) { const u = life / 0.55, e = u * u * (3 - 2 * u), rr = far * (1 - e) + R * 1.05 * e, aa = ang + (1 - e) * 0.9; px = cx + Math.cos(aa) * rr; py = cy + Math.sin(aa) * rr * 0.85; a = Math.min(1, u * 4) * 0.9; sc = 0.8 + 0.2 * e; }
        else { const u = (life - 0.55) / 0.45, e = u * u, aa = ang + Math.PI * 0.35, rr = R * 1.05 + e * far * 0.9; px = cx + Math.cos(aa) * rr; py = cy + Math.sin(aa) * rr * 0.85; a = (1 - u) * 0.9; sc = 1 - 0.25 * u; check = true; }
        card(P, px, py, a * P.cardA, sc * (PHONE ? 0.8 : 0.85), rnd(i, 3) > 0.5 ? '#F87171' : '#FBBF24', check);
      }

      // hub
      x.save(); x.shadowColor = 'rgba(247,121,43,.55)'; x.shadowBlur = 40; x.fillStyle = P.hub; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill(); x.restore();
      x.strokeStyle = P.hubLine; x.lineWidth = 2.5; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.stroke();
      const pulse = 0.5 + 0.5 * Math.sin(ph * TAU * 2);
      x.strokeStyle = `rgba(247,121,43,${0.25 * pulse})`; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, R + 9 + pulse * 6, 0, TAU); x.stroke();
      if (logo.complete && logo.naturalWidth) {
        const lw = R * 1.62, lh = (lw * logo.naturalHeight) / logo.naturalWidth; // logo fills most of the hub, fully opaque
        if (P.logoGlow) { const lg = x.createRadialGradient(cx, cy, 0, cx, cy, R * 0.95); lg.addColorStop(0, P.logoGlow); lg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = lg; x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.fill(); }
        x.drawImage(logo, cx - lw / 2, cy - lh / 2, lw, lh);
      }

      // labelled tickets
      const LB = PHONE ? LABELS_PHONE : LABELS_DESKTOP, n = LB.length;
      for (let i = 0; i < n; i++) {
        const life = (ph + i / n) % 1; let p, a, done = false, k;
        if (!PHONE) {
          const ang = ([-90, 20, 130, -20, 50][i] * Math.PI) / 180, rx = R * 2.35, ry = R * 2.15, far = R * 5; k = 1;
          if (life < 0.22) { const u = life / 0.22, e = 1 - Math.pow(1 - u, 3); p = [cx + Math.cos(ang) * (far * (1 - e) + rx * e), cy + Math.sin(ang) * (far * (1 - e) + ry * e)]; a = Math.min(1, u * 2.5); }
          else if (life < 0.5) { p = [cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry]; a = 1; done = life > 0.36; }
          else if (life < 0.62) { const u = (life - 0.5) / 0.12, e = u * u; p = [cx + Math.cos(ang) * rx * (1 + e * 0.6), cy + Math.sin(ang) * ry * (1 + e * 0.6)]; a = 1 - u; done = true; }
          else continue;
        } else {
          k = 1.45; const [oxx, sy] = [[-0.15, -1], [0.15, 1], [0.15, -1], [-0.15, 1], [0, -1], [0, 1]][i];
          const tx = cx + oxx * W, ty = cy + sy * R * (sy < 0 ? 1.75 : 1.85), sx = cx + oxx * W * 2.2, syy = cy + sy * R * 4;
          if (life < 0.08) { const u = life / 0.08, e = 1 - Math.pow(1 - u, 3); p = [sx + (tx - sx) * e, syy + (ty - syy) * e]; a = Math.min(1, u * 2.5); }
          else if (life < 0.28) { p = [tx, ty]; a = 1; done = life > 0.18; }
          else if (life < 0.33) { const u = (life - 0.28) / 0.05; p = [tx, ty + sy * u * 40]; a = 1 - u; done = true; }
          else continue;
        }
        tag(P, p[0], p[1], a, LB[i], done, k);
      }

      // shade so the headline stays readable (desktop: left side · phone: bottom, where the copy starts)
      const sh = PHONE ? x.createLinearGradient(0, 470, 0, 600) : x.createLinearGradient(0, 0, W, 0);
      const c4 = (al) => `rgba(${P.bgRGB},${al})`;
      if (PHONE) { sh.addColorStop(0, c4(0)); sh.addColorStop(1, c4(1)); } // fades into the page just above the headline
      else { sh.addColorStop(0, c4(P.shade[0])); sh.addColorStop(0.36, c4(P.shade[1])); sh.addColorStop(P.shade[2] ? 0.62 : 0.58, c4(P.shade[2])); sh.addColorStop(1, c4(P.shade[3])); }
      x.fillStyle = sh; x.fillRect(-W, -H, W * 3, H * 3);
    }

    function card(P, px, py, a, sc, color, check) {
      x.save(); x.globalAlpha = a; x.translate(px, py); x.scale(sc, sc);
      x.fillStyle = P.card; x.strokeStyle = P.cardLine; x.lineWidth = 1.5;
      const w = 74, h = 44; x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 10); x.fill(); x.stroke();
      if (check) { x.fillStyle = 'rgba(34,197,94,.9)'; x.beginPath(); x.arc(-w / 2 + 16, 0, 8, 0, TAU); x.fill(); x.strokeStyle = P.checkInk; x.lineWidth = 2.5; x.beginPath(); x.moveTo(-w / 2 + 12, 0); x.lineTo(-w / 2 + 15, 3.5); x.lineTo(-w / 2 + 20, -4); x.stroke(); }
      else { x.fillStyle = color; x.beginPath(); x.arc(-w / 2 + 16, 0, 7, 0, TAU); x.fill(); }
      x.fillStyle = P.bar1; x.fillRect(-w / 2 + 30, -8, 30, 5); x.fillStyle = P.bar2; x.fillRect(-w / 2 + 30, 3, 22, 4);
      x.restore();
    }

    function tag(P, px, py, a, text, done, k) {
      x.save(); x.globalAlpha = a; x.translate(px, py); x.scale(k, k);
      x.font = `600 19px ${font}`;
      const w = x.measureText(text).width + 62, h = 46;
      x.shadowColor = P.shadow; x.shadowBlur = 18; x.fillStyle = P.tag;
      x.strokeStyle = done ? 'rgba(34,197,94,.75)' : 'rgba(247,121,43,.55)'; x.lineWidth = 1.8;
      x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 12); x.fill(); x.shadowBlur = 0; if (P.tagLine) x.stroke();
      if (P.stripe) { x.save(); x.beginPath(); x.roundRect(-w / 2, -h / 2, w, h, 12); x.clip(); x.fillStyle = done ? '#22C55E' : '#F7792B'; x.fillRect(-w / 2, -h / 2, 5, h); x.restore(); }
      const dx = -w / 2 + 22;
      if (done) { x.fillStyle = '#22C55E'; x.beginPath(); x.arc(dx, 0, 10, 0, TAU); x.fill(); x.strokeStyle = P.checkInk; x.lineWidth = 3; x.beginPath(); x.moveTo(dx - 5, 0); x.lineTo(dx - 1, 4); x.lineTo(dx + 5, -4); x.stroke(); }
      else { x.fillStyle = '#F87171'; x.beginPath(); x.arc(dx, 0, 8, 0, TAU); x.fill(); }
      x.fillStyle = P.tagText; x.textBaseline = 'middle'; x.fillText(text, -w / 2 + 42, 1);
      x.restore();
    }

    const t0 = performance.now() - 3000; // start a few seconds in, so labels are already on screen
    const frame = (now) => { draw(((now - t0) / 1000) % LOOP); raf = requestAnimationFrame(frame); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };
    const start = () => {
      stop();
      if (still.matches) { draw(wide.matches ? 3 : 1.5); return; }
      if (visible) raf = requestAnimationFrame(frame);
    };
    const restart = () => { size(); start(); };

    const ro = new ResizeObserver(restart); ro.observe(c);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); }); io.observe(c);
    wide.addEventListener('change', restart); still.addEventListener('change', restart);
    logos.dark.onload = logos.light.onload = () => { if (!raf) start(); };
    const mo = new MutationObserver(start); mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
      const fam = getComputedStyle(document.body).fontFamily; if (fam) font = fam;
      size(); start(); c.classList.add('on');
    });
    return () => { stop(); mo.disconnect(); ro.disconnect(); io.disconnect(); wide.removeEventListener('change', restart); still.removeEventListener('change', restart); };
  }, []);

  return <div className="iv-bg" aria-hidden="true"><canvas ref={ref} /></div>;
}
