/* ==========================================================================
   booth.js — the PhotoBooth.

   Flow:  Start → camera wakes → 3·2·1 → flash → capture (×3 or ×4)
          → strip is composed on a canvas → preview → Save / Again.

   Everything happens locally in the browser. No upload, no server.
   The "look" (Natural / Blush / Powder / Silver) is baked into each shot
   at capture time; the strip style (Paper / Blush / Midnight), title,
   date and last line can be changed after the fact — the strip re-renders.
   ========================================================================== */

const SHOT_W = 800, SHOT_H = 600;               // each captured frame (4:3)
const STRIP = { W: 900, M: 64, gap: 26, head: 178, foot: 208 };

const STYLES = {
  paper: {
    bg: ["#FBF8F6", "#F5EEF0"], glowP: "rgba(243,207,217,.55)", glowB: "rgba(201,219,243,.55)",
    mat: "#FFFFFF", line: "rgba(38,42,54,.16)", title: "#262A36", text: "#6B6F7E", accent: "#C4788F",
  },
  blush: {
    bg: ["#F5D6E0", "#FBECF1"], glowP: "rgba(255,255,255,.7)", glowB: "rgba(201,219,243,.6)",
    mat: "#FFFFFF", line: "rgba(158,90,114,.28)", title: "#6E3A4E", text: "#9E5A72", accent: "#C4788F",
  },
  midnight: {
    bg: ["#0F1322", "#1B2138"], glowP: "rgba(231,179,196,.22)", glowB: "rgba(110,146,211,.28)",
    mat: "#1C2236", line: "rgba(147,177,227,.42)", title: "#EEEAF1", text: "#B7B3C2", accent: "#93B1E3",
  },
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawSpaced(ctx, text, cx, y, spacing) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let x = cx - total / 2;
  const prevAlign = ctx.textAlign;
  ctx.textAlign = "left";
  chars.forEach((c, i) => { ctx.fillText(c, x, y); x += widths[i] + spacing; });
  ctx.textAlign = prevAlign;
}

function fitFont(ctx, text, maxWidth, size, build) {
  let s = size;
  ctx.font = build(s);
  while (s > 18 && ctx.measureText(text).width > maxWidth) { s -= 2; ctx.font = build(s); }
}

function drawCorners(ctx, x, y, w, h, len, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  const pts = [
    [x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1],
  ];
  pts.forEach(([px, py, sx, sy]) => {
    ctx.beginPath();
    ctx.moveTo(px + 0.5, py + sy * len + 0.5);
    ctx.lineTo(px + 0.5, py + 0.5);
    ctx.lineTo(px + sx * len + 0.5, py + 0.5);
    ctx.stroke();
  });
}

/* ---------- looks, applied to each captured shot ---------- */
function applyLook(ctx, w, h, look) {
  if (look === "silver") {
    const img = ctx.getImageData(0, 0, w, h);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      let l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      l = 128 + (l - 128) * 1.08;          // a little contrast
      l = Math.max(0, Math.min(255, l));
      d[i] = d[i + 1] = d[i + 2] = l;
    }
    ctx.putImageData(img, 0, 0);
    return;
  }
  if (look === "blush" || look === "powder") {
    ctx.save();
    ctx.globalCompositeOperation = "soft-light";
    ctx.fillStyle = look === "blush" ? "rgba(236,120,160,.6)" : "rgba(92,140,224,.55)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "screen";
    ctx.fillStyle = look === "blush" ? "rgba(255,214,226,.12)" : "rgba(214,228,250,.12)";
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
}

/* ---------- the strip itself ---------- */
export function renderStrip({ shots, style, title, date, line, mark }) {
  const S = STYLES[style] || STYLES.paper;
  const count = shots.length;
  const fw = STRIP.W - STRIP.M * 2;
  const fh = Math.round(fw * 3 / 4);
  const H = STRIP.head + count * fh + (count - 1) * STRIP.gap + STRIP.foot;

  const c = document.createElement("canvas");
  c.width = STRIP.W; c.height = H;
  const ctx = c.getContext("2d");

  // background: quiet vertical gradient + two soft pools of light
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, S.bg[0]); g.addColorStop(1, S.bg[1]);
  ctx.fillStyle = g; ctx.fillRect(0, 0, STRIP.W, H);
  const gp = ctx.createRadialGradient(STRIP.W * 0.2, 90, 10, STRIP.W * 0.2, 90, 520);
  gp.addColorStop(0, S.glowP); gp.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gp; ctx.fillRect(0, 0, STRIP.W, H);
  const gb = ctx.createRadialGradient(STRIP.W * 0.85, H - 120, 10, STRIP.W * 0.85, H - 120, 560);
  gb.addColorStop(0, S.glowB); gb.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gb; ctx.fillRect(0, 0, STRIP.W, H);

  drawCorners(ctx, 22, 22, STRIP.W - 44, H - 44, 26, S.line);

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // title
  const titleText = (title || "").trim() || "One More Frame";
  ctx.fillStyle = S.title;
  fitFont(ctx, titleText, fw - 20, 50, (s) => `italic 300 ${s}px "Fraunces", Georgia, serif`);
  ctx.fillText(titleText, STRIP.W / 2, 80);

  // date
  if (date && date.trim()) {
    ctx.fillStyle = S.text;
    ctx.font = '500 15px "Instrument Sans", Arial, sans-serif';
    drawSpaced(ctx, date.trim().toUpperCase(), STRIP.W / 2, 128, 4);
  }

  ctx.fillStyle = S.line;
  ctx.fillRect(STRIP.M, STRIP.head - 24, fw, 1);

  // frames
  shots.forEach((shot, i) => {
    const y = STRIP.head + i * (fh + STRIP.gap);
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.10)";
    ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
    roundRect(ctx, STRIP.M - 8, y - 8, fw + 16, fh + 16, 10);
    ctx.fillStyle = S.mat; ctx.fill();
    ctx.restore();
    ctx.save();
    roundRect(ctx, STRIP.M, y, fw, fh, 4);
    ctx.clip();
    ctx.drawImage(shot, STRIP.M, y, fw, fh);
    ctx.restore();
    ctx.strokeStyle = S.line; ctx.lineWidth = 1;
    ctx.strokeRect(STRIP.M + 0.5, y + 0.5, fw - 1, fh - 1);
  });

  // footer
  const fy = STRIP.head + count * fh + (count - 1) * STRIP.gap;
  ctx.fillStyle = S.line;
  ctx.fillRect(STRIP.M, fy + 28, fw, 1);
  if (line && line.trim()) {
    ctx.fillStyle = S.title;
    fitFont(ctx, line.trim(), fw - 20, 30, (s) => `italic 300 ${s}px "Fraunces", Georgia, serif`);
    ctx.fillText(line.trim(), STRIP.W / 2, fy + 86);
  }
  ctx.fillStyle = S.accent;
  ctx.font = '500 12px "Instrument Sans", Arial, sans-serif';
  drawSpaced(ctx, (mark || "ONE MORE FRAME").toUpperCase(), STRIP.W / 2, fy + 146, 5);

  return c;
}

/* ---------- the booth ---------- */
export function initBooth({ root, copy, sound }) {
  const q = (s) => root.querySelector(s);
  const vf = q(".viewfinder");
  const video = vf.querySelector("video");
  const countEl = q(".viewfinder__count");
  const flashEl = q(".viewfinder__flash");
  const msgEl = q(".viewfinder__msg");
  const shotsEl = q(".shots");
  const stripImg = q(".strip-preview");
  const startBtn = q('[data-booth="start"]');
  const againBtn = q('[data-booth="again"]');
  const saveBtn = q('[data-booth="save"]');
  const offBtn = q('[data-booth="off"]');
  const titleIn = q("#stripTitle");
  const dateIn = q("#stripDate");
  const lineIn = q("#stripLine");
  const mirrorIn = q("#mirrorToggle");
  const noteEl = q(".booth__note");

  const state = { count: 4, look: "natural", style: "paper", mirror: true, shots: [], stream: null, strip: null, busy: false };

  // defaults
  dateIn.value = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) { noteEl.textContent = copy.booth.iosNote; noteEl.hidden = false; }
  msgEl.textContent = copy.booth.idle;

  function setPhase(p) { root.dataset.phase = p; }
  function showMsg(t) { msgEl.textContent = t; vf.classList.remove("is-live"); }

  function renderShots() {
    shotsEl.style.setProperty("--n", state.count);
    shotsEl.innerHTML = "";
    for (let i = 0; i < state.count; i++) {
      const d = document.createElement("div");
      d.className = "shot" + (state.shots[i] ? " is-filled" : "");
      if (state.shots[i]) {
        const im = document.createElement("img");
        im.alt = `Frame ${i + 1}`;
        im.src = state.shots[i].toDataURL("image/jpeg", 0.8);
        d.appendChild(im);
      }
      shotsEl.appendChild(d);
    }
  }

  async function ensureStream() {
    if (state.stream) return;
    if (!window.isSecureContext) throw new Error("insecure");
    if (!navigator.mediaDevices?.getUserMedia) throw new Error("unsupported");
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } },
      audio: false,
    });
    state.stream = stream;
    video.srcObject = stream;
    await video.play().catch(() => {});
    // wait until we actually have pixels
    const t0 = performance.now();
    while (!video.videoWidth && performance.now() - t0 < 4000) await sleep(50);
    vf.classList.add("is-live");
  }

  function errorText(err) {
    const msg = err?.message || "";
    if (msg === "insecure") return copy.booth.insecure;
    if (msg === "unsupported") return copy.booth.unsupported;
    if (location.protocol === "file:") return copy.booth.offline;
    const name = err?.name || "";
    if (/NotAllowed|Permission|Security/i.test(name)) return copy.booth.denied;
    if (/NotFound|Devices|Overconstrained/i.test(name)) return copy.booth.noCamera;
    return copy.booth.denied;
  }

  async function countdown() {
    for (const num of [3, 2, 1]) {
      countEl.innerHTML = `<span>${num}</span>`;
      await sleep(900);
    }
    countEl.innerHTML = "";
  }

  function grab() {
    const c = document.createElement("canvas");
    c.width = SHOT_W; c.height = SHOT_H;
    const ctx = c.getContext("2d");
    const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
    const scale = Math.max(SHOT_W / vw, SHOT_H / vh);       // cover-crop
    const sw = SHOT_W / scale, sh = SHOT_H / scale;
    const sx = (vw - sw) / 2, sy = (vh - sh) / 2;
    ctx.save();
    if (state.mirror) { ctx.translate(SHOT_W, 0); ctx.scale(-1, 1); }
    ctx.drawImage(video, sx, sy, sw, sh, 0, 0, SHOT_W, SHOT_H);
    ctx.restore();
    applyLook(ctx, SHOT_W, SHOT_H, state.look);
    return c;
  }

  async function capture() {
    flashEl.classList.remove("is-on");
    void flashEl.offsetWidth;                // restart the animation
    flashEl.classList.add("is-on");
    sound?.shutter?.();
    await sleep(60);
    state.shots.push(grab());
    renderShots();
  }

  async function compose() {
    try {
      await Promise.all([
        document.fonts.load('italic 300 50px "Fraunces"'),
        document.fonts.load('italic 300 30px "Fraunces"'),
        document.fonts.load('500 15px "Instrument Sans"'),
      ]);
    } catch { /* fall back to system fonts */ }
    state.strip = renderStrip({
      shots: state.shots,
      style: state.style,
      title: titleIn.value,
      date: dateIn.value,
      line: lineIn.value,
      mark: copy.booth.stripMark,
    });
    stripImg.src = state.strip.toDataURL("image/png");
  }

  async function start() {
    if (state.busy) return;
    state.busy = true;
    startBtn.disabled = true; againBtn.disabled = true;
    try {
      await ensureStream();
    } catch (err) {
      showMsg(errorText(err));
      setPhase("idle");
      state.busy = false; startBtn.disabled = false; againBtn.disabled = false;
      return;
    }
    state.shots = [];
    renderShots();
    setPhase("live");
    vf.scrollIntoView({ behavior: "smooth", block: "center" });
    await sleep(500);
    for (let i = 0; i < state.count; i++) {
      await countdown();
      await capture();
      if (i < state.count - 1) await sleep(1300);
    }
    await compose();
    setPhase("done");
    q("#boothResult")?.scrollIntoView({ behavior: "smooth", block: "start" });
    state.busy = false; startBtn.disabled = false; againBtn.disabled = false;
  }

  function save() {
    if (!state.strip) return;
    const slug = new Date().toISOString().slice(0, 10);
    state.strip.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `one-more-frame-${slug}.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
    }, "image/png");
  }

  function off() {
    if (state.stream) state.stream.getTracks().forEach((t) => t.stop());
    state.stream = null;
    video.srcObject = null;
    state.shots = [];
    renderShots();
    showMsg(copy.booth.idle);
    setPhase("idle");
  }

  /* ---------- wiring ---------- */
  startBtn.addEventListener("click", start);
  againBtn.addEventListener("click", start);
  saveBtn.addEventListener("click", save);
  offBtn.addEventListener("click", off);

  root.querySelectorAll('input[name="count"]').forEach((r) => r.addEventListener("change", () => {
    state.count = Number(r.value);
    if (root.dataset.phase === "live") return;
    state.shots = state.shots.slice(0, state.count);
    renderShots();
    if (root.dataset.phase === "done" && state.shots.length === state.count) compose();
  }));
  root.querySelectorAll('input[name="look"]').forEach((r) => r.addEventListener("change", () => {
    state.look = r.value; vf.dataset.look = r.value;
  }));
  root.querySelectorAll('input[name="style"]').forEach((r) => r.addEventListener("change", () => {
    state.style = r.value; if (root.dataset.phase === "done") compose();
  }));
  mirrorIn.addEventListener("change", () => { state.mirror = mirrorIn.checked; vf.classList.toggle("is-mirrored", state.mirror); });

  let recomposeTimer = 0;
  [titleIn, dateIn, lineIn].forEach((el) => el.addEventListener("input", () => {
    if (root.dataset.phase !== "done") return;
    clearTimeout(recomposeTimer);
    recomposeTimer = setTimeout(compose, 220);
  }));

  window.addEventListener("pagehide", () => { if (state.stream) state.stream.getTracks().forEach((t) => t.stop()); });

  renderShots();
  return { start, off };
}
