/* ==========================================================================
   copy.js — every visible line of writing on the site lives here.
   Edit freely. Keep lines short; the layout gives each one room.
   Captions for individual photos/videos live in media-manifest.js.
   ========================================================================== */

export const copy = {
  site: {
    title: "One More Frame",
    eyebrow: "a private photo booth",
    line: "a small photo booth, kept open late",
    enter: "Step in",
    traceHint: "tap anywhere to leave a trace",
  },

  /* Short fragments, shown one under the other with a lot of air. */
  intro: [
    "Some pictures are proof that something happened. These are proof that I paid attention.",
    "Not a gallery. A gallery asks you to stand back.",
    "One at a time, the way they arrived.",
  ],

  reel: {
    eyebrow: "The reel",
    title: "Frames I kept",
    sub: "Left, right, or let it drift.",
    keep: "Keep",
    kept: "Kept",
    shuffle: "Shuffle",
    drift: "Let it drift",
    driftOn: "Drifting…",
    prev: "Previous frame",
    next: "Next frame",
  },

  booth: {
    eyebrow: "The booth",
    title: "Your turn.",
    sub: "Four frames, three seconds apart. The camera stays on this page — so do the pictures.",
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
    iosNote: "On an iPhone the strip may open in a new tab — press and hold to save it.",
    labels: {
      frames: "Frames",
      look: "Look",
      strip: "Strip",
      mirror: "Mirror the preview",
      title: "Title",
      date: "Date",
      line: "Last line",
    },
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
      "None of this asks for anything. It just wanted somewhere to be.",
    ],
  },

  closing: {
    frameLabel: "An empty frame. Tap it.",
    big: "One frame left empty.",
    small: "On purpose.",
    footerNote: "made by hand, mostly at night",
    /* Optional: put your name here if you want to sign it. Leave "" to stay quiet. */
    signature: "",
  },

  ui: {
    themeToMidnight: "Switch to midnight mode",
    themeToDaydream: "Switch to daydream mode",
    soundOn: "Turn sound off",
    soundOff: "Turn sound on",
  },
};
