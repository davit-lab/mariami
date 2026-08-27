/* ==========================================================================
   reel.js — the MediaSlider.
   Renders every entry of media-manifest.js as one slide:
     ImageSlide  (photo inside the frame, blurred echo of itself behind it)
     VideoSlide  (autoplays muted when active, pauses when not; tiny controls)
     TextSlide   (a written interlude inside the same frame)
   Navigation: swipe / drag, arrow keys, side buttons, the tick strip.
   Extras: "Keep" a frame (remembered on this device), "Shuffle",
           "Let it drift" (a slow, automatic slideshow).
   ========================================================================== */

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.5v11l9-5.5-9-5.5Z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6.5h2.6v11H8zM13.4 6.5H16v11h-2.6z"/></svg>',
  muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="m15.5 9.5 4 5M19.5 9.5l-4 5" fill="none"/></svg>',
  sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none"/></svg>',
};

const KEPT_KEY = "omf-kept";
const pad2 = (n) => String(n).padStart(2, "0");
const sleepMs = { image: 5600, text: 4800, videoMax: 22000 };

function loadKept() {
  try { return JSON.parse(localStorage.getItem(KEPT_KEY) || "[]"); } catch { return []; }
}
function saveKept(set) {
  try { localStorage.setItem(KEPT_KEY, JSON.stringify([...set])); } catch { /* private mode etc. */ }
}

export function initReel({ root, media, copy, onKept }) {
  const viewport = root.querySelector(".reel__viewport");
  const track = root.querySelector(".reel__track");
  const captionEl = root.querySelector(".reel__caption");
  const counterEl = root.querySelector(".reel__counter");
  const ticksEl = root.querySelector(".reel__ticks");
  const keepBtn = root.querySelector('[data-reel="keep"]');
  const shuffleBtn = root.querySelector('[data-reel="shuffle"]');
  const driftBtn = root.querySelector('[data-reel="drift"]');

  const kept = new Set(loadKept());
  const n = media.length;
  let index = 0;
  let drifting = false;
  let driftTimer = 0;
  let inView = false;
  let captionTimer = 0;

  /* ---------- build slides ---------- */
  const slides = media.map(buildSlide);
  slides.forEach((s) => track.appendChild(s.el));

  media.forEach((item, i) => {
    const t = document.createElement("button");
    t.type = "button";
    t.className = "tick";
    t.setAttribute("aria-label", `Frame ${i + 1} of ${n}`);
    t.addEventListener("click", () => go(i));
    ticksEl.appendChild(t);
  });
  const ticks = [...ticksEl.children];

  function buildSlide(item, i) {
    const fig = document.createElement("figure");
    fig.className = `slide slide--${item.type}`;
    fig.dataset.index = i;
    if (kept.has(item.id)) fig.classList.add("is-kept");

    const frame = document.createElement("div");
    frame.className = "frame" + (item.type === "text" ? " frame--text" : "");
    const inner = document.createElement("div");
    inner.className = "frame__inner";

    const slide = { el: fig, item, video: null, playBtn: null, muteBtn: null, prog: null, onEnded: null };

    if (item.type === "image") {
      const bd = document.createElement("div");
      bd.className = "frame__backdrop";
      bd.style.backgroundImage = `url("${item.src}")`;
      const img = document.createElement("img");
      img.className = "frame__img";
      img.src = item.src;
      img.alt = item.alt || "";
      img.decoding = "async";
      img.draggable = false;
      inner.append(bd, img);
    } else if (item.type === "video") {
      const bd = document.createElement("div");
      bd.className = "frame__backdrop";
      if (item.poster) bd.style.backgroundImage = `url("${item.poster}")`;

      const v = document.createElement("video");
      v.className = "frame__video";
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute("muted", "");
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.loop = true;
      v.preload = "metadata";
      if (item.poster) v.poster = item.poster;
      if (item.alt) v.setAttribute("aria-label", item.alt);
      addSource(v, item.src);
      if (item.fallback) addSource(v, item.fallback);

      const ui = document.createElement("div");
      ui.className = "video-ui";
      ui.innerHTML =
        `<button type="button" class="vbtn" data-v="play" aria-label="Pause">${ICON.pause}</button>` +
        `<div class="vprog"><i></i></div>` +
        `<button type="button" class="vbtn" data-v="mute" aria-label="Turn sound on" aria-pressed="false">${ICON.muted}</button>`;

      slide.video = v;
      slide.playBtn = ui.querySelector('[data-v="play"]');
      slide.muteBtn = ui.querySelector('[data-v="mute"]');
      slide.prog = ui.querySelector(".vprog i");

      v.addEventListener("timeupdate", () => {
        if (v.duration) slide.prog.style.width = `${(v.currentTime / v.duration) * 100}%`;
      });
      v.addEventListener("play", () => setPlayIcon(slide, true));
      v.addEventListener("pause", () => setPlayIcon(slide, false));
      slide.playBtn.addEventListener("click", () => (v.paused ? v.play().catch(() => {}) : v.pause()));
      slide.muteBtn.addEventListener("click", () => {
        v.muted = !v.muted;
        slide.muteBtn.innerHTML = v.muted ? ICON.muted : ICON.sound;
        slide.muteBtn.setAttribute("aria-pressed", String(!v.muted));
        slide.muteBtn.setAttribute("aria-label", v.muted ? "Turn sound on" : "Turn sound off");
      });

      inner.append(bd, v, ui);
    } else {
      const p = document.createElement("p");
      p.className = "interlude";
      p.textContent = item.text || "";
      inner.appendChild(p);
    }

    const dot = document.createElement("span");
    dot.className = "frame__kept";
    dot.setAttribute("aria-hidden", "true");
    frame.append(inner, dot);
    fig.appendChild(frame);
    return slide;
  }

  function addSource(video, src) {
    const s = document.createElement("source");
    s.src = src;
    s.type = /\.mov$/i.test(src) ? "video/quicktime" : "video/mp4";
    video.appendChild(s);
  }

  function setPlayIcon(slide, playing) {
    slide.playBtn.innerHTML = playing ? ICON.pause : ICON.play;
    slide.playBtn.setAttribute("aria-label", playing ? "Pause" : "Play");
  }

  /* ---------- layout ---------- */
  function layout(offset = 0) {
    const vw = viewport.clientWidth;
    const el = slides[index].el;
    const sw = el.offsetWidth;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const x = vw / 2 - sw / 2 - index * (sw + gap) + offset;
    track.style.transform = `translate3d(${x}px, 0, 0)`;
  }

  /* ---------- navigation ---------- */
  function go(i) {
    i = ((i % n) + n) % n;
    if (i === index) { layout(); return; }
    slides[index].el.classList.remove("is-active");
    index = i;
    slides[index].el.classList.add("is-active");
    layout();
    updateUI();
    manageVideos();
    if (drifting) scheduleDrift();
  }
  const next = () => go(index + 1);
  const prev = () => go(index - 1);

  function updateUI() {
    const item = media[index];
    counterEl.textContent = `${pad2(index + 1)} / ${pad2(n)}`;
    ticks.forEach((t, i) => {
      t.classList.toggle("is-active", i === index);
      t.classList.toggle("is-kept", kept.has(media[i].id));
      t.setAttribute("aria-current", i === index ? "true" : "false");
    });
    // caption swap with a small focus pull
    clearTimeout(captionTimer);
    captionEl.classList.add("is-swapping");
    captionTimer = setTimeout(() => {
      captionEl.textContent = item.type === "text" ? "" : (item.caption || "");
      captionEl.classList.remove("is-swapping");
    }, 260);
    // keep button
    const keepable = item.type !== "text";
    keepBtn.disabled = !keepable;
    const isKept = kept.has(item.id);
    keepBtn.setAttribute("aria-pressed", String(isKept));
    keepBtn.querySelector("span").textContent = isKept ? copy.reel.kept : copy.reel.keep;
  }

  function manageVideos() {
    slides.forEach((s, i) => {
      if (!s.video) return;
      if (i === index && inView) {
        s.video.loop = !drifting;
        s.video.play().catch(() => {});
      } else {
        s.video.pause();
      }
    });
  }

  /* ---------- keep / shuffle / drift ---------- */
  keepBtn.addEventListener("click", () => {
    const item = media[index];
    if (item.type === "text") return;
    if (kept.has(item.id)) kept.delete(item.id); else kept.add(item.id);
    saveKept(kept);
    slides[index].el.classList.toggle("is-kept", kept.has(item.id));
    updateUI();
    onKept?.(kept.size);
  });

  shuffleBtn.addEventListener("click", () => {
    if (n < 2) return;
    let r;
    do { r = Math.floor(Math.random() * n); } while (r === index);
    go(r);
  });

  function scheduleDrift() {
    clearDrift();
    const s = slides[index];
    if (s.video) {
      s.video.loop = false;
      const onEnded = () => { if (drifting) next(); };
      s.onEnded = onEnded;
      s.video.addEventListener("ended", onEnded);
      driftTimer = setTimeout(() => { if (drifting) next(); }, sleepMs.videoMax);
    } else {
      driftTimer = setTimeout(() => { if (drifting) next(); }, s.item.type === "text" ? sleepMs.text : sleepMs.image);
    }
  }
  function clearDrift() {
    clearTimeout(driftTimer);
    slides.forEach((s) => {
      if (s.video && s.onEnded) { s.video.removeEventListener("ended", s.onEnded); s.onEnded = null; }
    });
  }
  function setDrift(on) {
    drifting = on;
    driftBtn.setAttribute("aria-pressed", String(on));
    driftBtn.querySelector("span").textContent = on ? copy.reel.driftOn : copy.reel.drift;
    root.classList.toggle("is-drifting", on);
    if (on) scheduleDrift();
    else { clearDrift(); const v = slides[index].video; if (v) v.loop = true; }
  }
  driftBtn.addEventListener("click", () => setDrift(!drifting));

  /* ---------- pointer: swipe / drag / tap ---------- */
  let drag = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.button !== 0) return;
    if (e.target.closest("button, a, input")) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, t: performance.now(), moved: false };
    try { viewport.setPointerCapture(e.pointerId); } catch { /* ignore */ }
  });
  viewport.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        drag.moved = true;
        track.classList.add("is-dragging");
        viewport.classList.add("is-grabbing");
      } else return;
    }
    drag.dx = dx;
    layout(dx * 0.85);
  });
  function endDrag(e) {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    track.classList.remove("is-dragging");
    viewport.classList.remove("is-grabbing");
    if (d.moved) {
      const dt = Math.max(performance.now() - d.t, 1);
      const velocity = Math.abs(d.dx) / dt; // px per ms
      if (Math.abs(d.dx) > 60 || velocity > 0.45) (d.dx < 0 ? next() : prev());
      else layout();
    } else {
      const fig = e.target.closest(".slide");
      if (fig && Number(fig.dataset.index) !== index) go(Number(fig.dataset.index));
    }
  }
  viewport.addEventListener("pointerup", endDrag);
  viewport.addEventListener("pointercancel", endDrag);

  /* ---------- buttons + keyboard ---------- */
  root.querySelectorAll('[data-reel="prev"]').forEach((b) => b.addEventListener("click", prev));
  root.querySelectorAll('[data-reel="next"]').forEach((b) => b.addEventListener("click", next));
  document.addEventListener("keydown", (e) => {
    if (!inView || document.body.classList.contains("drawer-open")) return;
    if (e.target.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
  });

  /* ---------- visibility ---------- */
  const io = new IntersectionObserver((entries) => {
    inView = entries[0].isIntersecting;
    manageVideos();
    if (drifting) { if (inView) scheduleDrift(); else clearDrift(); }
  }, { threshold: 0.25 });
  io.observe(root);

  const ro = new ResizeObserver(() => layout());
  ro.observe(viewport);
  window.addEventListener("load", () => layout());

  /* ---------- start ---------- */
  slides[0].el.classList.add("is-active");
  layout();
  updateUI();
  onKept?.(kept.size);

  return { go, next, prev, keptCount: () => kept.size };
}
