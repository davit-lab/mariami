(() => {
  // js/copy.js
  var copy = {
    site: {
      title: "One More Frame",
      eyebrow: "a private photo booth",
      line: "a small photo booth, kept open late",
      enter: "Step in",
      traceHint: "tap anywhere to leave a trace"
    },
    /* Short fragments, shown one under the other with a lot of air. */
    intro: [
      "Some pictures are proof that something happened. These are proof that I paid attention.",
      "Not a gallery. A gallery asks you to stand back.",
      "One at a time, the way they arrived."
    ],
    reel: {
      eyebrow: "The reel",
      title: "Frames I kept",
      sub: "Left, right, or let it drift.",
      keep: "Keep",
      kept: "Kept",
      shuffle: "Shuffle",
      drift: "Let it drift",
      driftOn: "Drifting\u2026",
      prev: "Previous frame",
      next: "Next frame"
    },
    booth: {
      eyebrow: "The booth",
      title: "Your turn.",
      sub: "Four frames, three seconds apart. The camera stays on this page \u2014 so do the pictures.",
      idle: "Empty booth. Start whenever you're ready.",
      start: "Start the booth",
      again: "Again",
      save: "Save strip",
      off: "Camera off",
      denied: "The camera's shy. The booth will wait.",
      noCamera: "No camera found on this device. The reel doesn't mind.",
      unsupported: "This browser doesn't do cameras. Try Safari or Chrome.",
      insecure: "The camera only wakes up on https or localhost.",
      offline: "Opened straight from the folder. The camera needs a local server \u2014 run start-windows.bat (or start-mac-linux.command) and use the http://localhost address instead.",
      defaultTitle: "One More Frame",
      defaultLine: "kept, not posted",
      stripMark: "ONE MORE FRAME",
      iosNote: "On an iPhone the strip may open in a new tab \u2014 press and hold to save it.",
      labels: {
        frames: "Frames",
        look: "Look",
        strip: "Strip",
        mirror: "Mirror the preview",
        title: "Title",
        date: "Date",
        line: "Last line"
      }
    },
    notes: {
      button: "Notes",
      eyebrow: "Notes",
      title: "Left in the margins",
      close: "Close",
      keptLabel: "Frames kept",
      items: [
        "Photographs are rumours about a person. These are the ones I believe.",
        "The strange part isn't that I noticed. It's how little effort it took.",
        "Hair that never agrees with the wind. A squint at any screen. Small things, kept anyway.",
        "There's no plan here. There's a photo booth, and someone I'd wait in line for.",
        "The fourth frame is always the honest one. Ask anyone who's been in a booth.",
        "None of this asks for anything. It just wanted somewhere to be."
      ]
    },
    closing: {
      frameLabel: "An empty frame. Tap it.",
      big: "One frame left empty.",
      small: "On purpose.",
      footerNote: "made by hand, mostly at night",
      /* Optional: put your name here if you want to sign it. Leave "" to stay quiet. */
      signature: ""
    },
    ui: {
      themeToMidnight: "Switch to midnight mode",
      themeToDaydream: "Switch to daydream mode",
      soundOn: "Turn sound off",
      soundOff: "Turn sound on"
    }
  };

  // js/media-manifest.js
  var media = [
    {
      id: 1,
      type: "image",
      src: "media/images/IMG_3811.JPG",
      alt: "Mirror portrait behind a pale curtain, black and white",
      caption: "Face hidden. Doesn't help."
    },
    {
      id: 2,
      type: "text",
      text: "Some people arrive loudly. She just adjusts the light."
    },
    {
      id: 3,
      type: "image",
      src: "media/images/IMG_3821.JPG",
      alt: "Night portrait in a shearling collar, city lights behind",
      caption: "Cold night. The jacket got the credit. It wasn't the jacket."
    },
    {
      id: 4,
      type: "image",
      src: "media/images/IMG_3823.JPG",
      alt: "Grey afternoon in a garden by an old stone house, black and white",
      caption: "An old house, a grey afternoon, and the wind getting there first."
    },
    {
      id: 5,
      type: "video",
      src: "media/videos/IMG_3816.mp4",
      fallback: "media/videos/IMG_3816.MOV",
      poster: "media/posters/IMG_3816.jpg",
      alt: "Black-and-white clip at night",
      caption: "Starts serious. Doesn't last."
    },
    {
      id: 6,
      type: "image",
      src: "media/images/IMG_3827.JPG",
      alt: "Winter portrait with a scarf, eyes closed",
      caption: "Winter, allegedly."
    },
    {
      id: 7,
      type: "image",
      src: "media/images/IMG_3829.JPG",
      alt: "Close portrait with glasses, lying down",
      caption: "Glasses on, half asleep. The freckles do the talking."
    },
    {
      id: 8,
      type: "text",
      text: "The nice thing about a photo booth is that it doesn't ask why you came back."
    },
    {
      id: 9,
      type: "image",
      src: "media/images/IMG_3820.JPG",
      alt: "Mirror portrait in a salon, a painted rose on the wall",
      caption: "A salon mirror, a red rose on the wall, and a clock nobody was watching."
    },
    {
      id: 10,
      type: "image",
      src: "media/images/IMG_3825.JPG",
      alt: "A playful face-filter selfie",
      caption: "Not everything here is serious. She made sure of that."
    },
    {
      id: 11,
      type: "video",
      src: "media/videos/IMG_3817.mp4",
      fallback: "media/videos/IMG_3817.MOV",
      poster: "media/posters/IMG_3817.jpg",
      alt: "Clip in pink light",
      caption: "Pink light and not much else. Didn't need much else."
    },
    {
      id: 12,
      type: "image",
      src: "media/images/IMG_3818.JPG",
      alt: "Doubled film photo on a park bench, sunglasses",
      caption: "Twice, because once seemed unfair."
    },
    {
      id: 13,
      type: "image",
      src: "media/images/IMG_3814.JPG",
      alt: "Elevator mirror portrait with braids and sunglasses",
      caption: "Elevator, braids, sunglasses indoors. Unbothered."
    },
    {
      id: 14,
      type: "image",
      src: "media/images/IMG_3812.JPG",
      alt: "Looking over the top of sunglasses",
      caption: "Over the sunglasses. That's the whole caption."
    },
    {
      id: 15,
      type: "text",
      text: "Somewhere between the third and fourth frame, people stop performing. That's the one I'd keep."
    },
    {
      id: 16,
      type: "image",
      src: "media/images/IMG_3822.JPG",
      alt: "Towel-wrapped hair and a sheet mask, in a robe",
      caption: "Towel crown, sheet mask, zero apologies."
    },
    {
      id: 17,
      type: "image",
      src: "media/images/IMG_3824.JPG",
      alt: "Night portrait under a tree, with stickers",
      caption: "Night out. She brought a committee."
    },
    {
      id: 18,
      type: "image",
      src: "media/images/IMG_3828.JPG",
      alt: "High-contrast black-and-white portrait, turned sideways",
      caption: "Sideways, and still the first thing you'd notice."
    },
    {
      id: 19,
      type: "video",
      src: "media/videos/IMG_3819.mp4",
      fallback: "media/videos/IMG_3819.MOV",
      poster: "media/posters/IMG_3819.jpg",
      alt: "Candid clip in a caf\xE9",
      caption: "Mid-sentence, mid-caf\xE9. The best ones usually are."
    },
    {
      id: 20,
      type: "image",
      src: "media/images/IMG_3815.JPG",
      alt: "Close portrait in late sunlight",
      caption: "Late sun, going straight for the eyes."
    },
    {
      id: 21,
      type: "text",
      text: "I tried to write this properly. This is as proper as it got."
    }
  ];

  // js/reel.js
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.5v11l9-5.5-9-5.5Z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6.5h2.6v11H8zM13.4 6.5H16v11h-2.6z"/></svg>',
    muted: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="m15.5 9.5 4 5M19.5 9.5l-4 5" fill="none"/></svg>',
    sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5H4Z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" fill="none"/></svg>'
  };
  var KEPT_KEY = "omf-kept";
  var pad2 = (n) => String(n).padStart(2, "0");
  var sleepMs = { image: 5600, text: 4800, videoMax: 22e3 };
  function loadKept() {
    try {
      return JSON.parse(localStorage.getItem(KEPT_KEY) || "[]");
    } catch {
      return [];
    }
  }
  function saveKept(set) {
    try {
      localStorage.setItem(KEPT_KEY, JSON.stringify([...set]));
    } catch {
    }
  }
  function initReel({ root, media: media2, copy: copy2, onKept }) {
    const viewport = root.querySelector(".reel__viewport");
    const track = root.querySelector(".reel__track");
    const captionEl = root.querySelector(".reel__caption");
    const counterEl = root.querySelector(".reel__counter");
    const ticksEl = root.querySelector(".reel__ticks");
    const keepBtn = root.querySelector('[data-reel="keep"]');
    const shuffleBtn = root.querySelector('[data-reel="shuffle"]');
    const driftBtn = root.querySelector('[data-reel="drift"]');
    const kept = new Set(loadKept());
    const n = media2.length;
    let index = 0;
    let drifting = false;
    let driftTimer = 0;
    let inView = false;
    let captionTimer = 0;
    const slides = media2.map(buildSlide);
    slides.forEach((s) => track.appendChild(s.el));
    media2.forEach((item, i) => {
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
        ui.innerHTML = `<button type="button" class="vbtn" data-v="play" aria-label="Pause">${ICON.pause}</button><div class="vprog"><i></i></div><button type="button" class="vbtn" data-v="mute" aria-label="Turn sound on" aria-pressed="false">${ICON.muted}</button>`;
        slide.video = v;
        slide.playBtn = ui.querySelector('[data-v="play"]');
        slide.muteBtn = ui.querySelector('[data-v="mute"]');
        slide.prog = ui.querySelector(".vprog i");
        v.addEventListener("timeupdate", () => {
          if (v.duration) slide.prog.style.width = `${v.currentTime / v.duration * 100}%`;
        });
        v.addEventListener("play", () => setPlayIcon(slide, true));
        v.addEventListener("pause", () => setPlayIcon(slide, false));
        slide.playBtn.addEventListener("click", () => v.paused ? v.play().catch(() => {
        }) : v.pause());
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
    function layout(offset = 0) {
      const vw = viewport.clientWidth;
      const el = slides[index].el;
      const sw = el.offsetWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const x = vw / 2 - sw / 2 - index * (sw + gap) + offset;
      track.style.transform = `translate3d(${x}px, 0, 0)`;
    }
    function go(i) {
      i = (i % n + n) % n;
      if (i === index) {
        layout();
        return;
      }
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
      const item = media2[index];
      counterEl.textContent = `${pad2(index + 1)} / ${pad2(n)}`;
      ticks.forEach((t, i) => {
        t.classList.toggle("is-active", i === index);
        t.classList.toggle("is-kept", kept.has(media2[i].id));
        t.setAttribute("aria-current", i === index ? "true" : "false");
      });
      clearTimeout(captionTimer);
      captionEl.classList.add("is-swapping");
      captionTimer = setTimeout(() => {
        captionEl.textContent = item.type === "text" ? "" : item.caption || "";
        captionEl.classList.remove("is-swapping");
      }, 260);
      const keepable = item.type !== "text";
      keepBtn.disabled = !keepable;
      const isKept = kept.has(item.id);
      keepBtn.setAttribute("aria-pressed", String(isKept));
      keepBtn.querySelector("span").textContent = isKept ? copy2.reel.kept : copy2.reel.keep;
    }
    function manageVideos() {
      slides.forEach((s, i) => {
        if (!s.video) return;
        if (i === index && inView) {
          s.video.loop = !drifting;
          s.video.play().catch(() => {
          });
        } else {
          s.video.pause();
        }
      });
    }
    keepBtn.addEventListener("click", () => {
      const item = media2[index];
      if (item.type === "text") return;
      if (kept.has(item.id)) kept.delete(item.id);
      else kept.add(item.id);
      saveKept(kept);
      slides[index].el.classList.toggle("is-kept", kept.has(item.id));
      updateUI();
      onKept?.(kept.size);
    });
    shuffleBtn.addEventListener("click", () => {
      if (n < 2) return;
      let r;
      do {
        r = Math.floor(Math.random() * n);
      } while (r === index);
      go(r);
    });
    function scheduleDrift() {
      clearDrift();
      const s = slides[index];
      if (s.video) {
        s.video.loop = false;
        const onEnded = () => {
          if (drifting) next();
        };
        s.onEnded = onEnded;
        s.video.addEventListener("ended", onEnded);
        driftTimer = setTimeout(() => {
          if (drifting) next();
        }, sleepMs.videoMax);
      } else {
        driftTimer = setTimeout(() => {
          if (drifting) next();
        }, s.item.type === "text" ? sleepMs.text : sleepMs.image);
      }
    }
    function clearDrift() {
      clearTimeout(driftTimer);
      slides.forEach((s) => {
        if (s.video && s.onEnded) {
          s.video.removeEventListener("ended", s.onEnded);
          s.onEnded = null;
        }
      });
    }
    function setDrift(on) {
      drifting = on;
      driftBtn.setAttribute("aria-pressed", String(on));
      driftBtn.querySelector("span").textContent = on ? copy2.reel.driftOn : copy2.reel.drift;
      root.classList.toggle("is-drifting", on);
      if (on) scheduleDrift();
      else {
        clearDrift();
        const v = slides[index].video;
        if (v) v.loop = true;
      }
    }
    driftBtn.addEventListener("click", () => setDrift(!drifting));
    let drag = null;
    viewport.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (e.target.closest("button, a, input")) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, t: performance.now(), moved: false };
      try {
        viewport.setPointerCapture(e.pointerId);
      } catch {
      }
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
        const velocity = Math.abs(d.dx) / dt;
        if (Math.abs(d.dx) > 60 || velocity > 0.45) d.dx < 0 ? next() : prev();
        else layout();
      } else {
        const fig = e.target.closest(".slide");
        if (fig && Number(fig.dataset.index) !== index) go(Number(fig.dataset.index));
      }
    }
    viewport.addEventListener("pointerup", endDrag);
    viewport.addEventListener("pointercancel", endDrag);
    root.querySelectorAll('[data-reel="prev"]').forEach((b) => b.addEventListener("click", prev));
    root.querySelectorAll('[data-reel="next"]').forEach((b) => b.addEventListener("click", next));
    document.addEventListener("keydown", (e) => {
      if (!inView || document.body.classList.contains("drawer-open")) return;
      if (e.target.closest("input, textarea, select, [contenteditable]")) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
    });
    const io = new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      manageVideos();
      if (drifting) {
        if (inView) scheduleDrift();
        else clearDrift();
      }
    }, { threshold: 0.25 });
    io.observe(root);
    const ro = new ResizeObserver(() => layout());
    ro.observe(viewport);
    window.addEventListener("load", () => layout());
    slides[0].el.classList.add("is-active");
    layout();
    updateUI();
    onKept?.(kept.size);
    return { go, next, prev, keptCount: () => kept.size };
  }

  // js/booth.js
  var SHOT_W = 800;
  var SHOT_H = 600;
  var STRIP = { W: 900, M: 64, gap: 26, head: 178, foot: 208 };
  var STYLES = {
    paper: {
      bg: ["#FBF8F6", "#F5EEF0"],
      glowP: "rgba(243,207,217,.55)",
      glowB: "rgba(201,219,243,.55)",
      mat: "#FFFFFF",
      line: "rgba(38,42,54,.16)",
      title: "#262A36",
      text: "#6B6F7E",
      accent: "#C4788F"
    },
    blush: {
      bg: ["#F5D6E0", "#FBECF1"],
      glowP: "rgba(255,255,255,.7)",
      glowB: "rgba(201,219,243,.6)",
      mat: "#FFFFFF",
      line: "rgba(158,90,114,.28)",
      title: "#6E3A4E",
      text: "#9E5A72",
      accent: "#C4788F"
    },
    midnight: {
      bg: ["#0F1322", "#1B2138"],
      glowP: "rgba(231,179,196,.22)",
      glowB: "rgba(110,146,211,.28)",
      mat: "#1C2236",
      line: "rgba(147,177,227,.42)",
      title: "#EEEAF1",
      text: "#B7B3C2",
      accent: "#93B1E3"
    }
  };
  var sleep = (ms) => new Promise((r) => setTimeout(r, ms));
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
    chars.forEach((c, i) => {
      ctx.fillText(c, x, y);
      x += widths[i] + spacing;
    });
    ctx.textAlign = prevAlign;
  }
  function fitFont(ctx, text, maxWidth, size, build) {
    let s = size;
    ctx.font = build(s);
    while (s > 18 && ctx.measureText(text).width > maxWidth) {
      s -= 2;
      ctx.font = build(s);
    }
  }
  function drawCorners(ctx, x, y, w, h, len, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    const pts = [
      [x, y, 1, 1],
      [x + w, y, -1, 1],
      [x, y + h, 1, -1],
      [x + w, y + h, -1, -1]
    ];
    pts.forEach(([px, py, sx, sy]) => {
      ctx.beginPath();
      ctx.moveTo(px + 0.5, py + sy * len + 0.5);
      ctx.lineTo(px + 0.5, py + 0.5);
      ctx.lineTo(px + sx * len + 0.5, py + 0.5);
      ctx.stroke();
    });
  }
  function applyLook(ctx, w, h, look) {
    if (look === "silver") {
      const img = ctx.getImageData(0, 0, w, h);
      const d = img.data;
      for (let i = 0; i < d.length; i += 4) {
        let l = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        l = 128 + (l - 128) * 1.08;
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
  function renderStrip({ shots, style, title, date, line, mark }) {
    const S = STYLES[style] || STYLES.paper;
    const count = shots.length;
    const fw = STRIP.W - STRIP.M * 2;
    const fh = Math.round(fw * 3 / 4);
    const H = STRIP.head + count * fh + (count - 1) * STRIP.gap + STRIP.foot;
    const c = document.createElement("canvas");
    c.width = STRIP.W;
    c.height = H;
    const ctx = c.getContext("2d");
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, S.bg[0]);
    g.addColorStop(1, S.bg[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, STRIP.W, H);
    const gp = ctx.createRadialGradient(STRIP.W * 0.2, 90, 10, STRIP.W * 0.2, 90, 520);
    gp.addColorStop(0, S.glowP);
    gp.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gp;
    ctx.fillRect(0, 0, STRIP.W, H);
    const gb = ctx.createRadialGradient(STRIP.W * 0.85, H - 120, 10, STRIP.W * 0.85, H - 120, 560);
    gb.addColorStop(0, S.glowB);
    gb.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gb;
    ctx.fillRect(0, 0, STRIP.W, H);
    drawCorners(ctx, 22, 22, STRIP.W - 44, H - 44, 26, S.line);
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const titleText = (title || "").trim() || "One More Frame";
    ctx.fillStyle = S.title;
    fitFont(ctx, titleText, fw - 20, 50, (s) => `italic 300 ${s}px "Fraunces", Georgia, serif`);
    ctx.fillText(titleText, STRIP.W / 2, 80);
    if (date && date.trim()) {
      ctx.fillStyle = S.text;
      ctx.font = '500 15px "Instrument Sans", Arial, sans-serif';
      drawSpaced(ctx, date.trim().toUpperCase(), STRIP.W / 2, 128, 4);
    }
    ctx.fillStyle = S.line;
    ctx.fillRect(STRIP.M, STRIP.head - 24, fw, 1);
    shots.forEach((shot, i) => {
      const y = STRIP.head + i * (fh + STRIP.gap);
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.10)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      roundRect(ctx, STRIP.M - 8, y - 8, fw + 16, fh + 16, 10);
      ctx.fillStyle = S.mat;
      ctx.fill();
      ctx.restore();
      ctx.save();
      roundRect(ctx, STRIP.M, y, fw, fh, 4);
      ctx.clip();
      ctx.drawImage(shot, STRIP.M, y, fw, fh);
      ctx.restore();
      ctx.strokeStyle = S.line;
      ctx.lineWidth = 1;
      ctx.strokeRect(STRIP.M + 0.5, y + 0.5, fw - 1, fh - 1);
    });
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
  function initBooth({ root, copy: copy2, sound }) {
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
    dateIn.value = (/* @__PURE__ */ new Date()).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    if (/iPhone|iPad|iPod/i.test(navigator.userAgent)) {
      noteEl.textContent = copy2.booth.iosNote;
      noteEl.hidden = false;
    }
    msgEl.textContent = copy2.booth.idle;
    function setPhase(p) {
      root.dataset.phase = p;
    }
    function showMsg(t) {
      msgEl.textContent = t;
      vf.classList.remove("is-live");
    }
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
        audio: false
      });
      state.stream = stream;
      video.srcObject = stream;
      await video.play().catch(() => {
      });
      const t0 = performance.now();
      while (!video.videoWidth && performance.now() - t0 < 4e3) await sleep(50);
      vf.classList.add("is-live");
    }
    function errorText(err) {
      const msg = err?.message || "";
      if (msg === "insecure") return copy2.booth.insecure;
      if (msg === "unsupported") return copy2.booth.unsupported;
      if (location.protocol === "file:") return copy2.booth.offline;
      const name = err?.name || "";
      if (/NotAllowed|Permission|Security/i.test(name)) return copy2.booth.denied;
      if (/NotFound|Devices|Overconstrained/i.test(name)) return copy2.booth.noCamera;
      return copy2.booth.denied;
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
      c.width = SHOT_W;
      c.height = SHOT_H;
      const ctx = c.getContext("2d");
      const vw = video.videoWidth || 640, vh = video.videoHeight || 480;
      const scale = Math.max(SHOT_W / vw, SHOT_H / vh);
      const sw = SHOT_W / scale, sh = SHOT_H / scale;
      const sx = (vw - sw) / 2, sy = (vh - sh) / 2;
      ctx.save();
      if (state.mirror) {
        ctx.translate(SHOT_W, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, sx, sy, sw, sh, 0, 0, SHOT_W, SHOT_H);
      ctx.restore();
      applyLook(ctx, SHOT_W, SHOT_H, state.look);
      return c;
    }
    async function capture() {
      flashEl.classList.remove("is-on");
      void flashEl.offsetWidth;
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
          document.fonts.load('500 15px "Instrument Sans"')
        ]);
      } catch {
      }
      state.strip = renderStrip({
        shots: state.shots,
        style: state.style,
        title: titleIn.value,
        date: dateIn.value,
        line: lineIn.value,
        mark: copy2.booth.stripMark
      });
      stripImg.src = state.strip.toDataURL("image/png");
    }
    async function start() {
      if (state.busy) return;
      state.busy = true;
      startBtn.disabled = true;
      againBtn.disabled = true;
      try {
        await ensureStream();
      } catch (err) {
        showMsg(errorText(err));
        setPhase("idle");
        state.busy = false;
        startBtn.disabled = false;
        againBtn.disabled = false;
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
      state.busy = false;
      startBtn.disabled = false;
      againBtn.disabled = false;
    }
    function save() {
      if (!state.strip) return;
      const slug = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      state.strip.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `one-more-frame-${slug}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5e3);
      }, "image/png");
    }
    function off() {
      if (state.stream) state.stream.getTracks().forEach((t) => t.stop());
      state.stream = null;
      video.srcObject = null;
      state.shots = [];
      renderShots();
      showMsg(copy2.booth.idle);
      setPhase("idle");
    }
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
      state.look = r.value;
      vf.dataset.look = r.value;
    }));
    root.querySelectorAll('input[name="style"]').forEach((r) => r.addEventListener("change", () => {
      state.style = r.value;
      if (root.dataset.phase === "done") compose();
    }));
    mirrorIn.addEventListener("change", () => {
      state.mirror = mirrorIn.checked;
      vf.classList.toggle("is-mirrored", state.mirror);
    });
    let recomposeTimer = 0;
    [titleIn, dateIn, lineIn].forEach((el) => el.addEventListener("input", () => {
      if (root.dataset.phase !== "done") return;
      clearTimeout(recomposeTimer);
      recomposeTimer = setTimeout(compose, 220);
    }));
    window.addEventListener("pagehide", () => {
      if (state.stream) state.stream.getTracks().forEach((t) => t.stop());
    });
    renderShots();
    return { start, off };
  }

  // js/notes.js
  function initNotes({ root, button, copy: copy2 }) {
    const panel = root.querySelector(".drawer__panel");
    const scrim = root.querySelector(".drawer__scrim");
    const closeBtn = root.querySelector("#drawerClose");
    const list = root.querySelector("#notesList");
    const keptCount = root.querySelector("#keptCount");
    root.querySelector("#drawerEyebrow").textContent = copy2.notes.eyebrow;
    root.querySelector("#drawerTitle").textContent = copy2.notes.title;
    root.querySelector("#keptLabel").textContent = copy2.notes.keptLabel;
    closeBtn.textContent = copy2.notes.close;
    button.textContent = copy2.notes.button;
    list.innerHTML = "";
    copy2.notes.items.forEach((text, i) => {
      const li = document.createElement("li");
      li.style.setProperty("--i", i);
      li.textContent = text;
      list.appendChild(li);
    });
    let open = false;
    function setOpen(v) {
      open = v;
      root.classList.toggle("is-open", v);
      root.setAttribute("aria-hidden", String(!v));
      button.setAttribute("aria-expanded", String(v));
      document.body.classList.toggle("drawer-open", v);
      if (v) setTimeout(() => panel.focus({ preventScroll: true }), 80);
      else button.focus({ preventScroll: true });
    }
    button.addEventListener("click", () => setOpen(!open));
    closeBtn.addEventListener("click", () => setOpen(false));
    scrim.addEventListener("click", () => setOpen(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && open) setOpen(false);
    });
    return {
      open: () => setOpen(true),
      close: () => setOpen(false),
      setKept: (n) => {
        keptCount.textContent = String(n);
      }
    };
  }

  // js/ambient.js
  var reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function cssVar(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  }
  function initMotes(canvas) {
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0, H = 0, raf = 0, running = false;
    let palette = ["#F3CFD9", "#C9DBF3", "#FFFFFF"];
    const motes = [];
    const frames = [];
    const baseCount = reducedMotion() ? 0 : window.innerWidth < 720 ? 22 : 38;
    function refreshPalette() {
      palette = [cssVar("--blush") || palette[0], cssVar("--powder") || palette[1], cssVar("--rose") || palette[2]];
    }
    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function makeMote(x, y, burst2) {
      const r = burst2 ? 1 + Math.random() * 2.2 : 0.8 + Math.random() * 1.8;
      const a = burst2 ? Math.random() * Math.PI * 2 : 0;
      const sp = burst2 ? 0.6 + Math.random() * 1.6 : 0;
      return {
        x: x ?? Math.random() * W,
        y: y ?? Math.random() * H,
        r,
        vx: burst2 ? Math.cos(a) * sp : 0,
        vy: burst2 ? Math.sin(a) * sp - 0.6 : -(0.08 + Math.random() * 0.22),
        sway: Math.random() * Math.PI * 2,
        swayAmp: 0.15 + Math.random() * 0.35,
        life: burst2 ? 1 : Infinity,
        decay: burst2 ? 6e-3 + Math.random() * 6e-3 : 0,
        alpha: burst2 ? 0.9 : 0.12 + Math.random() * 0.3,
        color: palette[Math.floor(Math.random() * palette.length)]
      };
    }
    function makeFrame(x, y) {
      return {
        x,
        y,
        w: 26 + Math.random() * 16,
        rot: (Math.random() - 0.5) * 0.5,
        vr: (Math.random() - 0.5) * 6e-3,
        vy: -(0.35 + Math.random() * 0.3),
        vx: (Math.random() - 0.5) * 0.4,
        life: 1,
        decay: 45e-4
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
          m.vx *= 0.985;
          m.vy *= 0.985;
          if (m.life <= 0) {
            motes.splice(i, 1);
            continue;
          }
        } else if (m.y < -10) {
          m.y = H + 10;
          m.x = Math.random() * W;
        }
        const a = m.alpha * (m.decay ? Math.max(m.life, 0) : 1);
        ctx.globalAlpha = a;
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = a * 0.28;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = frames.length - 1; i >= 0; i--) {
        const f = frames[i];
        f.life -= f.decay;
        if (f.life <= 0) {
          frames.splice(i, 1);
          continue;
        }
        f.x += f.vx;
        f.y += f.vy;
        f.rot += f.vr;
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
      if (!running) {
        running = true;
        raf = requestAnimationFrame(step);
      }
    }
    function burst(x, y) {
      if (reducedMotion()) return;
      const n = 9 + Math.floor(Math.random() * 6);
      for (let i = 0; i < n; i++) motes.push(makeMote(x + (Math.random() - 0.5) * 10, y + (Math.random() - 0.5) * 10, true));
      frames.push(makeFrame(x, y));
      ensureRunning();
    }
    function pause() {
      cancelAnimationFrame(raf);
      running = false;
    }
    function resume() {
      if (motes.length || frames.length) ensureRunning();
    }
    resize();
    refreshPalette();
    for (let i = 0; i < baseCount; i++) motes.push(makeMote());
    ensureRunning();
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => document.hidden ? pause() : resume());
    return { burst, refreshPalette, pause, resume };
  }
  function createSound() {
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
      if (ctx.state === "suspended") ctx.resume().catch(() => {
      });
      return true;
    }
    function startPad() {
      const notes = [130.81, 196, 261.63, 329.63, 392];
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 520;
      lp.Q.value = 0.4;
      const delay = ctx.createDelay(1.5);
      delay.delayTime.value = 0.46;
      const fb = ctx.createGain();
      fb.gain.value = 0.34;
      const wet = ctx.createGain();
      wet.gain.value = 0.3;
      delay.connect(fb);
      fb.connect(delay);
      lp.connect(master);
      lp.connect(delay);
      delay.connect(wet);
      wet.connect(master);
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
        lfo.connect(lg);
        lg.connect(g.gain);
        o.connect(g);
        g.connect(lp);
        o.start();
        lfo.start();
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
      bp.type = "bandpass";
      bp.frequency.value = 2600;
      bp.Q.value = 0.9;
      const g = ctx.createGain();
      g.gain.value = 0.45;
      src.connect(bp);
      bp.connect(g);
      g.connect(ctx.destination);
      src.start(t);
      const o = ctx.createOscillator();
      o.frequency.setValueAtTime(240, t);
      o.frequency.exponentialRampToValueAtTime(80, t + 0.07);
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.22, t);
      og.gain.exponentialRampToValueAtTime(1e-3, t + 0.1);
      o.connect(og);
      og.connect(ctx.destination);
      o.start(t);
      o.stop(t + 0.12);
    }
    return {
      get enabled() {
        return enabled;
      },
      toggle,
      shutter
    };
  }

  // js/main.js
  var $ = (s, r = document) => r.querySelector(s);
  var THEME_KEY = "omf-theme";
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
    if (copy.closing.signature) {
      sig.textContent = copy.closing.signature;
      sig.hidden = false;
    }
  }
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
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.3, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
  }
  function initTheme(motes) {
    const btn = $("#themeBtn");
    const meta = $('meta[name="theme-color"]');
    let stored = null;
    try {
      stored = localStorage.getItem(THEME_KEY);
    } catch {
    }
    const apply = (t, animate) => {
      if (animate) {
        document.documentElement.classList.add("is-theming");
        setTimeout(() => document.documentElement.classList.remove("is-theming"), 1e3);
      }
      document.documentElement.dataset.theme = t;
      btn.setAttribute("aria-label", t === "daydream" ? copy.ui.themeToMidnight : copy.ui.themeToDaydream);
      meta.setAttribute("content", t === "daydream" ? "#FBF8F6" : "#0F1322");
      try {
        localStorage.setItem(THEME_KEY, t);
      } catch {
      }
      setTimeout(() => motes.refreshPalette(), 50);
    };
    apply(stored === "midnight" ? "midnight" : "daydream", false);
    btn.addEventListener("click", () => apply(document.documentElement.dataset.theme === "daydream" ? "midnight" : "daydream", true));
  }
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
    const io = new IntersectionObserver((entries) => {
      topbar.classList.toggle("is-visible", !entries[0].isIntersecting);
    }, { threshold: 0.35 });
    io.observe(hero);
    let traced = false;
    const trace = (e) => {
      if (e.target.closest("button, a, input, label, .closing__frame")) return;
      motes.burst(e.clientX, e.clientY);
      if (!traced) {
        traced = true;
        hint.classList.add("is-gone");
      }
    };
    hero.addEventListener("pointerdown", trace);
    $("#closing").addEventListener("pointerdown", trace);
  }
  function initClosing({ motes }) {
    const frame = $("#lastFrame");
    let timer = 0;
    const light = (x, y) => {
      frame.classList.add("is-lit");
      clearTimeout(timer);
      timer = setTimeout(() => frame.classList.remove("is-lit"), 7e3);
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
})();
