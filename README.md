# One More Frame

A small photo booth, kept open late.

A single-page site: an opening scene, a few written fragments, a reel that shows
your photos and videos one at a time, a working in-browser photo booth that
produces a downloadable strip, a notes drawer, a daydream / midnight mode,
and a quiet ending.

No build step. No framework. Plain HTML, CSS and JavaScript modules, so it runs
anywhere a static file can be served.

---

## Run it

**Windows:** extract the zip first — right-click it, *Extract All*, pick somewhere
real like your Desktop. Don't open the site from inside WinRAR or 7-Zip; those
show you a temporary folder and browsers refuse to run the page from there.
Then double-click **start-windows.bat**. It starts a small local server and
opens the site at `http://localhost:5173`. Leave the black window open while
you're looking at the site; close it when you're done.

**Mac / Linux:** double-click **start-mac-linux.command**, or in a terminal:

```bash
cd one-more-frame
python3 -m http.server 5173      # or:  npx --yes serve -l 5173 .
# → open http://localhost:5173
```

### Why a server, and what happens without one

If you just double-click `index.html`, the page opens over `file://`. Browsers
block JavaScript modules there — that's the *"blocked by CORS policy … origin
'null'"* error. The site works around it by loading a pre-built `js/bundle.js`
instead, so **double-clicking `index.html` does show the whole site**: the
opening, the reel, the notes, both themes.

The one thing that can't work over `file://` is the camera. Browsers only hand
it over on `http://localhost` or `https://`. The booth will say so instead of
failing silently.

If you edit any file in `js/`, rebuild the fallback bundle:

```bash
npx --yes esbuild js/main.js --bundle --format=iife --outfile=js/bundle.js
```

(Or ignore it — the server route always uses your edited files directly.)

### Putting it online

Upload the folder as-is to any static host — Netlify Drop lets you drag the
folder onto the page and gives you an https link in seconds; Vercel, Cloudflare
Pages and GitHub Pages work the same way. https means the booth works properly
on her phone. The page carries `noindex, nofollow`, but if you want it really
private, use a host that lets you password-protect the link.

---

## Folder structure

```
one-more-frame/
├── index.html              the page — all five scenes + the notes drawer
├── css/
│   └── styles.css          tokens, both themes, every scene, responsive rules
├── js/
│   ├── copy.js             ★ every line of writing on the site
│   ├── media-manifest.js   ★ the reel: which files, in what order, with what caption
│   ├── main.js             boot: pours copy in, theme/sound, reveals, hero, closing
│   ├── reel.js             MediaSlider (ImageSlide / VideoSlide / TextSlide)
│   ├── booth.js            PhotoBooth: camera, countdown, capture, strip, download
│   ├── notes.js            NotesDrawer
│   ├── ambient.js          light motes, "leave a trace", optional sound
│   └── bundle.js           auto-built fallback, used only when opened via file://
├── media/
│   ├── images/             your photos, exactly as supplied
│   ├── videos/             IMG_38xx.mp4 (browser-friendly) + IMG_38xx.MOV (your originals)
│   └── posters/            a still frame shown before each video plays
├── start-windows.bat       double-click on Windows
├── start-mac-linux.command double-click on Mac
├── package.json            only for `npm start`
└── README.md
```

The two starred files are the ones you'll actually edit.

---

## Swapping, adding or reordering photos and videos

Open `js/media-manifest.js`. It is one ordered array. Each object is one slide:

```js
{ id: 3,  type: "image", src: "media/images/IMG_3821.JPG", alt: "…", caption: "…" },
{ id: 5,  type: "video", src: "media/videos/IMG_3816.mp4",
          fallback: "media/videos/IMG_3816.MOV", poster: "media/posters/IMG_3816.jpg",
          alt: "…", caption: "…" },
{ id: 8,  type: "text",  text: "…" },     // a written interlude, same frame
```

- **Reorder** — move the objects. The counter (`07 / 21`) and the progress ticks follow.
- **Add a photo** — drop it into `media/images/`, add an object. Any size or
  aspect ratio works; the frame keeps the whole picture and fills the edges
  with a blurred echo of the same image.
- **Add a video** — drop it into `media/videos/`. iPhone `.MOV` files usually
  play in Safari and Chrome; for Firefox and older Android, make an `.mp4`
  copy and point `src` at it, with the `.MOV` as `fallback`. This is a
  lossless remux (no re-encoding):

  ```bash
  ffmpeg -i IMG_1234.MOV -c copy -movflags +faststart IMG_1234.mp4
  ffmpeg -ss 0.5 -i IMG_1234.MOV -frames:v 1 -q:v 3 ../posters/IMG_1234.jpg
  ```
- **Silence a frame** — set `caption: ""`.
- **Remove** — delete the object. `id` values just need to be unique; they are
  what "Keep" remembers.

Videos autoplay muted when their frame is active, pause when it isn't, and
loop. The small control pill has play/pause, a progress line, and a sound
toggle. In "Let it drift" mode a video plays once to the end, then the reel
moves on.

---

## Editing the writing

Everything is in `js/copy.js`: the opening line, the intro fragments, the
section titles, button labels, the notes drawer, the booth's messages and the
default strip title/last line, the closing lines, the footer.
There's an optional `closing.signature` — leave it empty to stay unsigned.

---

## How the booth works

1. **Start the booth** asks for the front camera via `getUserMedia`. The live
   preview is mirrored by default (there's a switch), and the chosen *look*
   is previewed with CSS.
2. A 3·2·1 countdown, a flash, an optional shutter click, and one frame is
   captured: the video is drawn onto an 800×600 canvas with a centered
   cover-crop, un-mirrored if you asked for that, then the look is baked in
   (Silver = luminance + a touch of contrast; Blush / Powder = soft-light tints).
3. Repeat three or four times, 1.3 s apart.
4. The strip is composed on a 900px-wide canvas: gradient paper with two soft
   pools of light, corner marks, the title in Fraunces italic, a letter-spaced
   date, each shot on a white (or midnight) mat with a hairline, the last line,
   and a small "ONE MORE FRAME" mark. Three strip styles: Paper, Blush, Midnight.
   Changing the style, title, date or last line after the fact re-renders the
   strip immediately.
5. **Save strip** exports a PNG via `canvas.toBlob` and a download link.
   On an iPhone the image may open in a new tab; press and hold to save it.
   **Again** takes a fresh set. **Camera off** releases the camera.

Nothing is uploaded. The camera feed and the pictures never leave the page.

---

## Everything else in the page

- **Daydream / Midnight** — the moon/sun in the top bar. Remembered on the device.
- **Sound** — off by default. When on: a very quiet synthesised pad, plus a
  shutter click when you step in and when the booth captures. No audio files
  are involved; it's all generated in the browser.
- **Leave a trace** — tap open ground on the opening or closing scene.
- **Keep** — marks a frame; a dot appears on it and under its tick. The notes
  drawer counts them. Stored locally in the browser.
- **Shuffle** — jumps to a random frame.
- **The last frame** — tap it.

Keyboard: ← → move the reel, Esc closes the notes, the empty frame responds to
Enter/Space. Reduced-motion settings are respected.

## Libraries

None. Two web fonts from Google Fonts (Fraunces, Instrument Sans), loaded from
`index.html`. If you'd rather self-host them, download the families and
update the `@font-face` links there.
