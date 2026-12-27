/* =============================================================================
   teeth.js
   The 12 clickable teeth of the mouth on the home page.

   - image:  the cut-out tooth inside /public/images/mouth
   - left / top / width / height: where the tooth sits on the mouth image,
     in % of the image size (so it scales with the screen)
   - albumId: (optional) id of the album in albums.js that this tooth unlocks
   - nameSide / nameHeight: where the album name shows on wide screens,
     "left" or "right" of the mouth, at the "top", "middle" or "bottom"
   - title: name shown to screen readers
   ============================================================================= */

export const teeth = [
  // --- Upper teeth, left to right ---
  { id: "upper-canine-left",   image: "/images/mouth/tooth-01.webp", left: 19.531, top: 25.977, width: 7.324,  height: 15.137, albumId: "dont-you-feel-so-special", nameSide: "left", nameHeight: "bottom", title: "Tooth 1" },
  { id: "upper-lateral-left",  image: "/images/mouth/tooth-02.webp", left: 27.051, top: 25.977, width: 8.691,  height: 13.379, albumId: "you-better-love-me-now", nameSide: "left", nameHeight: "middle", title: "Tooth 2" },
  { id: "upper-central-left",  image: "/images/mouth/tooth-03.webp", left: 36.035, top: 24.219, width: 13.77,  height: 17.09, albumId: "she-got-the-fire", nameSide: "left", nameHeight: "top", title: "Tooth 3" },
  { id: "upper-central-right", image: "/images/mouth/tooth-04.webp", left: 49.805, top: 24.219, width: 13.965, height: 17.09, albumId: "drugs-and-candy", nameSide: "right", nameHeight: "top", title: "Tooth 4" },
  { id: "upper-lateral-right", image: "/images/mouth/tooth-05.webp", left: 63.672, top: 25.977, width: 8.496,  height: 13.379, albumId: "you", nameSide: "right", nameHeight: "middle", title: "Tooth 5" },
  { id: "upper-canine-right",  image: "/images/mouth/tooth-06.webp", left: 71.875, top: 25.977, width: 8.789,   height: 14.941, albumId: "colors", nameSide: "right", nameHeight: "bottom", title: "Tooth 6" },

  // --- Lower teeth, left to right ---
  { id: "lower-left-3",  image: "/images/mouth/tooth-07.webp", left: 25.195, top: 61.719, width: 7.91,  height: 12.793, title: "Tooth 7" },
  { id: "lower-left-2",  image: "/images/mouth/tooth-08.webp", left: 32.812, top: 63.477, width: 8.398, height: 12.207, albumId: "instrumentals", nameSide: "left", nameHeight: "bottom", title: "Tooth 8" },
  { id: "lower-left-1",  image: "/images/mouth/tooth-09.webp", left: 41.211, top: 63.477, width: 8.691, height: 13.184, albumId: "rings-and-coats", nameSide: "left", nameHeight: "bottom", title: "Tooth 9" },
  { id: "lower-right-1", image: "/images/mouth/tooth-10.webp", left: 47.559, top: 65.43,  width: 9.863, height: 12.598, albumId: "love-days", nameSide: "right", nameHeight: "bottom", title: "Tooth 10" },
  { id: "lower-right-2", image: "/images/mouth/tooth-11.webp", left: 57.031, top: 63.867, width: 8.496, height: 12.598, albumId: "demos", nameSide: "right", nameHeight: "middle", title: "Tooth 11" },
  { id: "lower-right-3", image: "/images/mouth/tooth-12.webp", left: 65.234, top: 61.133, width: 8.105, height: 13.965, title: "Tooth 12" },
];
