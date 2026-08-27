/* ==========================================================================
   media-manifest.js — the reel, in order.

   This is the only file you need to touch to add, remove, reorder or
   re-caption anything in the reel. Each entry is one slide.

   Three kinds of slide:
     { type: "image", src, alt, caption }
     { type: "video", src, fallback, poster, alt, caption }
     { type: "text",  text }                       ← a written interlude

   Paths are relative to index.html:
     media/images/   your photos, exactly as supplied (IMG_38xx.JPG)
     media/videos/   IMG_38xx.mp4  = same clip, remuxed for browsers (plays everywhere)
                     IMG_38xx.MOV  = your original file, used as a fallback source
     media/posters/  a still frame shown before each video loads

   To add a photo: drop it in media/images/ and add one object below.
   To reorder: move the objects. The counter and progress ticks follow.
   Captions are optional — set caption: "" for a silent frame.
   ========================================================================== */

export const media = [
  {
    id: 1,
    type: "image",
    src: "media/images/IMG_3811.JPG",
    alt: "Mirror portrait behind a pale curtain, black and white",
    caption: "Face hidden. Doesn't help.",
  },
  {
    id: 2,
    type: "text",
    text: "Some people arrive loudly. She just adjusts the light.",
  },
  {
    id: 3,
    type: "image",
    src: "media/images/IMG_3821.JPG",
    alt: "Night portrait in a shearling collar, city lights behind",
    caption: "Cold night. The jacket got the credit. It wasn't the jacket.",
  },
  {
    id: 4,
    type: "image",
    src: "media/images/IMG_3823.JPG",
    alt: "Grey afternoon in a garden by an old stone house, black and white",
    caption: "An old house, a grey afternoon, and the wind getting there first.",
  },
  {
    id: 5,
    type: "video",
    src: "media/videos/IMG_3816.mp4",
    fallback: "media/videos/IMG_3816.MOV",
    poster: "media/posters/IMG_3816.jpg",
    alt: "Black-and-white clip at night",
    caption: "Starts serious. Doesn't last.",
  },
  {
    id: 6,
    type: "image",
    src: "media/images/IMG_3827.JPG",
    alt: "Winter portrait with a scarf, eyes closed",
    caption: "Winter, allegedly.",
  },
  {
    id: 7,
    type: "image",
    src: "media/images/IMG_3829.JPG",
    alt: "Close portrait with glasses, lying down",
    caption: "Glasses on, half asleep. The freckles do the talking.",
  },
  {
    id: 8,
    type: "text",
    text: "The nice thing about a photo booth is that it doesn't ask why you came back.",
  },
  {
    id: 9,
    type: "image",
    src: "media/images/IMG_3820.JPG",
    alt: "Mirror portrait in a salon, a painted rose on the wall",
    caption: "A salon mirror, a red rose on the wall, and a clock nobody was watching.",
  },
  {
    id: 10,
    type: "image",
    src: "media/images/IMG_3825.JPG",
    alt: "A playful face-filter selfie",
    caption: "Not everything here is serious. She made sure of that.",
  },
  {
    id: 11,
    type: "video",
    src: "media/videos/IMG_3817.mp4",
    fallback: "media/videos/IMG_3817.MOV",
    poster: "media/posters/IMG_3817.jpg",
    alt: "Clip in pink light",
    caption: "Pink light and not much else. Didn't need much else.",
  },
  {
    id: 12,
    type: "image",
    src: "media/images/IMG_3818.JPG",
    alt: "Doubled film photo on a park bench, sunglasses",
    caption: "Twice, because once seemed unfair.",
  },
  {
    id: 13,
    type: "image",
    src: "media/images/IMG_3814.JPG",
    alt: "Elevator mirror portrait with braids and sunglasses",
    caption: "Elevator, braids, sunglasses indoors. Unbothered.",
  },
  {
    id: 14,
    type: "image",
    src: "media/images/IMG_3812.JPG",
    alt: "Looking over the top of sunglasses",
    caption: "Over the sunglasses. That's the whole caption.",
  },
  {
    id: 15,
    type: "text",
    text: "Somewhere between the third and fourth frame, people stop performing. That's the one I'd keep.",
  },
  {
    id: 16,
    type: "image",
    src: "media/images/IMG_3822.JPG",
    alt: "Towel-wrapped hair and a sheet mask, in a robe",
    caption: "Towel crown, sheet mask, zero apologies.",
  },
  {
    id: 17,
    type: "image",
    src: "media/images/IMG_3824.JPG",
    alt: "Night portrait under a tree, with stickers",
    caption: "Night out. She brought a committee.",
  },
  {
    id: 18,
    type: "image",
    src: "media/images/IMG_3828.JPG",
    alt: "High-contrast black-and-white portrait, turned sideways",
    caption: "Sideways, and still the first thing you'd notice.",
  },
  {
    id: 19,
    type: "video",
    src: "media/videos/IMG_3819.mp4",
    fallback: "media/videos/IMG_3819.MOV",
    poster: "media/posters/IMG_3819.jpg",
    alt: "Candid clip in a café",
    caption: "Mid-sentence, mid-café. The best ones usually are.",
  },
  {
    id: 20,
    type: "image",
    src: "media/images/IMG_3815.JPG",
    alt: "Close portrait in late sunlight",
    caption: "Late sun, going straight for the eyes.",
  },
  {
    id: 21,
    type: "text",
    text: "I tried to write this properly. This is as proper as it got.",
  },
];
