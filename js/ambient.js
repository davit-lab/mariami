/* ==========================================================================
   ambient.js — atmosphere.
   initMotes(canvas)  → slow light motes drifting across the page, plus
                        "leave a trace" bursts (motes + a tiny drifting frame).
   createSound()      → optional audio, all synthesised in the browser:
                        a very quiet ambient pad, and a shutter click for
                        the booth. Nothing plays until the sound toggle is on.
   ========================================================================== */

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function cssVar(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function initMotes(canvas) {
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let W = 0, H = 0, raf = 0, running = false;
  let palette = ["#F3CFD9", "#C9DBF3", "#FFFFFF"];
  const motes = [];
  const frames = [];
  const baseCount = reducedMotion() ? 0 : (window.innerWidth < 720 ? 22 : 38);

  function refreshPalette() {
    palette = [cssVar("--blush") || palette[0], cssVar("--powder") || palette[1], cssVar("--rose") || palette[2]];
  }

  function resize() {
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function makeMote(x, y, burst) {
    const r = burst ? 1 + Math.random() * 2.2 : 0.8 + Math.random() * 1.8;
    const a = burst ? Math.random() * Math.PI * 2 : 0;
    const sp = burst ? 0.6 + Math.random() * 1.6 : 0;
    return {
      x: x ?? Math.random() * W,
      y: y ?? Math.random() * H,
      r,
      vx: burst ? Math.cos(a) * sp : 0,
      vy: burst ? Math.sin(a) * sp - 0.6 : -(0.08 + Math.random() * 0.22),
      sway: Math.random() * Math.PI * 2,
      swayAmp: 0.15 + Math.random() * 0.35,
      life: burst ? 1 : Infinity,
      decay: burst ? 0.006 + Math.random() * 0.006 : 0,
      alpha: burst ? 0.9 : 0.12 + Math.random() * 0.3,
      color: palette[Math.floor(Math.random() * palette.length)],
    };
  }

  function makeFrame(x, y) {
    return {
      x, y,
      w: 26 + Math.random() * 16,
      rot: (Math.random() - 0.5) * 0.5,
      vr: (Math.random() - 0.5) * 0.006,
      vy: -(0.35 + Math.random() * 0.3),
      vx: (Math.random() - 0.5) * 0.4,
      life: 1,
      decay: 0.0045,
    };
  }

  function step() {
    ctx.clearRect(0, 0, W, H);
    const line = cssVar("--rose") || "#C4788F";

    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i];
      m.sway += 0.01;
      m.x += m.vx + Math.sin(m.sway) * m.swayAmp * 0.3;
      m.y += m.vy;
      if (m.decay) {
        m.life -= m.decay;
        m.vx *= 0.985; m.vy *= 0.985;
        if (m.life <= 0) { motes.splice(i, 1); continue; }
      } else if (m.y < -10) {
        m.y = H + 10; m.x = Math.random() * W;
      }
      const a = m.alpha * (m.decay ? Math.max(m.life, 0) : 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = m.color;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
      // soft halo
      ctx.globalAlpha = a * 0.28;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = frames.length - 1; i >= 0; i--) {
      const f = frames[i];
      f.life -= f.decay;
      if (f.life <= 0) { frames.splice(i, 1); continue; }
      f.x += f.vx; f.y += f.vy; f.rot += f.vr;
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.globalAlpha = Math.min(1, f.life * 1.4) * 0.7;
      ctx.strokeStyle = line;
      ctx.lineWidth = 1;
      const w = f.w, h = f.w * 1.25;
      ctx.strokeRect(-w / 2, -h / 2, w, h);
      ctx.globalAlpha *= 0.5;
      ctx.strokeRect(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    if (motes.length || frames.length) raf = requestAnimationFrame(step);
    else running = false;
  }

  function ensureRunning() {
    if (!running) { running = true; raf = requestAnimationFrame(step); }
  }

  function burst(x, y) {
    if (reducedMotion()) return;
    const n = 9 + Math.floor(Math.random() * 6);
    for (let i = 0; i < n; i++) motes.push(makeMote(x + (Math.random() - 0.5) * 10, y + (Math.random() - 0.5) * 10, true));
    frames.push(makeFrame(x, y));
    ensureRunning();
  }

  function pause() { cancelAnimationFrame(raf); running = false; }
  function resume() { if (motes.length || frames.length) ensureRunning(); }

  resize();
  refreshPalette();
  for (let i = 0; i < baseCount; i++) motes.push(makeMote());
  ensureRunning();

  window.addEventListener("resize", resize, { passive: true });
  document.addEventListener("visibilitychange", () => (document.hidden ? pause() : resume()));

  return { burst, refreshPalette, pause, resume };
}

/* ---------- Sound ---------- */
export function createSound() {
  let ctx = null, master = null, pad = null, enabled = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return true;
  }

  // A slow, quiet pad: a few soft tones under a low-pass, with a gentle echo.
  function startPad() {
    const notes = [130.81, 196.0, 261.63, 329.63, 392.0]; // C3 G3 C4 E4 G4
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.value = 520; lp.Q.value = 0.4;
    const delay = ctx.createDelay(1.5);
    delay.delayTime.value = 0.46;
    const fb = ctx.createGain(); fb.gain.value = 0.34;
    const wet = ctx.createGain(); wet.gain.value = 0.3;
    delay.connect(fb); fb.connect(delay);
    lp.connect(master); lp.connect(delay); delay.connect(wet); wet.connect(master);

    const voices = notes.map((f, i) => {
      const o = ctx.createOscillator();
      o.type = i % 2 ? "sine" : "triangle";
      o.frequency.value = f;
      o.detune.value = i % 2 ? -5 : 5;
      const g = ctx.createGain();
      g.gain.value = 0.06;
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.045 + i * 0.019;
      const lg = ctx.createGain();
      lg.gain.value = 0.045;
      lfo.connect(lg); lg.connect(g.gain);
      o.connect(g); g.connect(lp);
      o.start(); lfo.start();
      return { o, g, lfo };
    });
    pad = { voices, lp, delay, fb, wet };
  }

  function toggle() {
    if (!ensure()) return false;
    enabled = !enabled;
    const t = ctx.currentTime;
    master.gain.cancelScheduledValues(t);
    if (enabled) {
      if (!pad) startPad();
      master.gain.setTargetAtTime(0.4, t, 1.4);
    } else {
      master.gain.setTargetAtTime(0, t, 0.5);
    }
    return enabled;
  }

  // A short mechanical click: filtered noise plus a low thump.
  function shutter() {
    if (!enabled || !ensure()) return;
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * 0.09);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass"; bp.frequency.value = 2600; bp.Q.value = 0.9;
    const g = ctx.createGain(); g.gain.value = 0.45;
    src.connect(bp); bp.connect(g); g.connect(ctx.destination);
    src.start(t);

    const o = ctx.createOscillator();
    o.frequency.setValueAtTime(240, t);
    o.frequency.exponentialRampToValueAtTime(80, t + 0.07);
    const og = ctx.createGain();
    og.gain.setValueAtTime(0.22, t);
    og.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
    o.connect(og); og.connect(ctx.destination);
    o.start(t); o.stop(t + 0.12);
  }

  return {
    get enabled() { return enabled; },
    toggle,
    shutter,
  };
}
