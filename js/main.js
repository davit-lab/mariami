/* ==========================================================================
   main.js — boot.
   Pours copy.js into the page, wires the top bar, the focus-pull reveals,
   the hero entrance, "leave a trace", the closing frame, and starts the
   reel, the booth, the notes drawer and the ambient layer.
   ========================================================================== */

import { copy } from "./copy.js";
import { media } from "./media-manifest.js";
import { initReel } from "./reel.js";
import { initBooth } from "./booth.js";
import { initNotes } from "./notes.js";
import { initMotes, createSound } from "./ambient.js";

const $ = (s, r = document) => r.querySelector(s);
const THEME_KEY = "omf-theme";

/* ---------- copy → DOM ---------- */
function pourCopy() {
  document.title = copy.site.title;
  $("#heroEyebrow").textContent = copy.site.eyebrow;
  $("#heroLine").textContent = copy.site.line;
  $("#enterBtn").textContent = copy.site.enter;
  $("#traceHint").textContent = copy.site.traceHint;
  $(".topbar__brand").textContent = copy.site.title;

  const stack = $("#introStack");
  stack.innerHTML = "";
  copy.intro.forEach((t) => {
    const p = document.createElement("p");
    p.className = "fragment";
    p.dataset.reveal = "words";
    p.textContent = t;
    stack.appendChild(p);
  });

  $("#reelEyebrow").textContent = copy.reel.eyebrow;
  $("#reelTitle").textContent = copy.reel.title;
  $("#reelSub").textContent = copy.reel.sub;
  $('[data-reel="keep"] span').textContent = copy.reel.keep;
  $('[data-reel="shuffle"] span').textContent = copy.reel.shuffle;
  $('[data-reel="drift"] span').textContent = copy.reel.drift;
  document.querySelectorAll('[data-reel="prev"]').forEach((b) => b.setAttribute("aria-label", copy.reel.prev));
  document.querySelectorAll('[data-reel="next"]').forEach((b) => b.setAttribute("aria-label", copy.reel.next));

  $("#boothEyebrow").textContent = copy.booth.eyebrow;
  $("#boothTitle").textContent = copy.booth.title;
  $("#boothSub").textContent = copy.booth.sub;
  $('[data-booth="start"]').textContent = copy.booth.start;
  $('[data-booth="again"]').textContent = copy.booth.again;
  $('[data-booth="save"]').textContent = copy.booth.save;
  $('[data-booth="off"]').textContent = copy.booth.off;
  $("#lblFrames").textContent = copy.booth.labels.frames;
  $("#lblLook").textContent = copy.booth.labels.look;
  $("#lblStrip").textContent = copy.booth.labels.strip;
  $(".switch__label").textContent = copy.booth.labels.mirror;
  $("#stripTitle").value = copy.booth.defaultTitle;
  $("#stripLine").value = copy.booth.defaultLine;
  $("#lblTitle").textContent = copy.booth.labels.title;
  $("#lblDate").textContent = copy.booth.labels.date;
  $("#lblLine").textContent = copy.booth.labels.line;

  $("#lastFrame").setAttribute("aria-label", copy.closing.frameLabel);
  $("#closingBig").textContent = copy.closing.big;
  $("#closingSmall").textContent = copy.closing.small;
  $("#footerNote").textContent = copy.closing.footerNote;
  $(".footer__brand").textContent = copy.site.title;
  const sig = $("#closingSig");
  if (copy.closing.signature) { sig.textContent = copy.closing.signature; sig.hidden = false; }
}

/* ---------- focus-pull reveals ---------- */
function splitWords(el) {
  const text = el.textContent.trim();
  el.textContent = "";
  text.split(/\s+/).forEach((w, i) => {
    const s = document.createElement("span");
    s.className = "w";
    s.textContent = w;
    s.style.setProperty("--d", `${i * 85}ms`);
    el.appendChild(s);
    el.appendChild(document.createTextNode(" "));
  });
}
function initReveals() {
  document.querySelectorAll('[data-reveal="words"]').forEach(splitWords);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.3, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
}

/* ---------- theme ---------- */
function initTheme(motes) {
  const btn = $("#themeBtn");
  const meta = $('meta[name="theme-color"]');
  let stored = null;
  try { stored = localStorage.getItem(THEME_KEY); } catch { /* ignore */ }
  const apply = (t, animate) => {
    if (animate) {
      document.documentElement.classList.add("is-theming");
      setTimeout(() => document.documentElement.classList.remove("is-theming"), 1000);
    }
    document.documentElement.dataset.theme = t;
    btn.setAttribute("aria-label", t === "daydream" ? copy.ui.themeToMidnight : copy.ui.themeToDaydream);
    meta.setAttribute("content", t === "daydream" ? "#FBF8F6" : "#0F1322");
    try { localStorage.setItem(THEME_KEY, t); } catch { /* ignore */ }
    setTimeout(() => motes.refreshPalette(), 50);
  };
  apply(stored === "midnight" ? "midnight" : "daydream", false);
  btn.addEventListener("click", () => apply(document.documentElement.dataset.theme === "daydream" ? "midnight" : "daydream", true));
}

/* ---------- sound ---------- */
function initSound() {
  const sound = createSound();
  const btn = $("#soundBtn");
  btn.setAttribute("aria-label", copy.ui.soundOff);
  btn.addEventListener("click", () => {
    const on = sound.toggle();
    btn.setAttribute("aria-pressed", String(on));
    btn.setAttribute("aria-label", on ? copy.ui.soundOn : copy.ui.soundOff);
  });
  return sound;
}

/* ---------- hero: step in, top bar, traces ---------- */
function initHero({ motes, sound }) {
  const hero = $("#hero");
  const topbar = $("#topbar");
  const flash = $("#flash");
  const hint = $("#traceHint");
  const enter = $("#enterBtn");

  enter.addEventListener("click", () => {
    flash.classList.remove("is-on");
    void flash.offsetWidth;
    flash.classList.add("is-on");
    sound.shutter();
    setTimeout(() => $("#intro").scrollIntoView({ behavior: "smooth", block: "start" }), 220);
  });

  // top bar appears once the hero has been left behind
  const io = new IntersectionObserver((entries) => {
    topbar.classList.toggle("is-visible", !entries[0].isIntersecting);
  }, { threshold: 0.35 });
  io.observe(hero);

  // leave a trace: a tap on open ground releases a few motes and a tiny frame
  let traced = false;
  const trace = (e) => {
    if (e.target.closest("button, a, input, label, .closing__frame")) return;
    motes.burst(e.clientX, e.clientY);
    if (!traced) { traced = true; hint.classList.add("is-gone"); }
  };
  hero.addEventListener("pointerdown", trace);
  $("#closing").addEventListener("pointerdown", trace);
}

/* ---------- closing: the empty frame ---------- */
function initClosing({ motes }) {
  const frame = $("#lastFrame");
  let timer = 0;
  const light = (x, y) => {
    frame.classList.add("is-lit");
    clearTimeout(timer);
    timer = setTimeout(() => frame.classList.remove("is-lit"), 7000);
    if (x != null) motes.burst(x, y);
  };
  frame.addEventListener("click", (e) => light(e.clientX, e.clientY));
  frame.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const r = frame.getBoundingClientRect();
      light(r.left + r.width / 2, r.top + r.height / 2);
    }
  });
}

/* ---------- boot ---------- */
function boot() {
  pourCopy();
  const motes = initMotes($("#motes"));
  const sound = initSound();
  initTheme(motes);
  initReveals();
  initHero({ motes, sound });
  initClosing({ motes });

  const notes = initNotes({ root: $("#drawer"), button: $("#notesBtn"), copy });
  initReel({ root: $("#reel"), media, copy, onKept: (n) => notes.setKept(n) });
  initBooth({ root: $("#booth"), copy, sound });
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
