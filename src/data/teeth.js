/* =============================================================================
   teeth.js
   The 12 clickable teeth of the mouth on the home page.

   - image:  the cut-out tooth inside /public/images/mouth
   - left / top / width / height: where the tooth sits on the mouth image,
     in % of the image size (so it scales with the screen)
   - soundSrc: the track that plays when this tooth falls, e.g.
     "/audio/track-01.mp3". While it is null, a placeholder tone plays instead.
   - title: name shown to screen readers (and later, the song title)
   ============================================================================= */

export const teeth = [
  // --- Upper teeth, left to right ---
  { id: "upper-canine-left",   image: "/images/mouth/tooth-01.webp", left: 19.531, top: 27.148, width: 7.324,  height: 13.965, soundSrc: null, title: "Track 1" },
  { id: "upper-lateral-left",  image: "/images/mouth/tooth-02.webp", left: 27.051, top: 27.148, width: 8.691,  height: 12.207, soundSrc: null, title: "Track 2" },
  { id: "upper-central-left",  image: "/images/mouth/tooth-03.webp", left: 36.035, top: 25.391, width: 13.77,  height: 15.918, soundSrc: null, title: "Track 3" },
  { id: "upper-central-right", image: "/images/mouth/tooth-04.webp", left: 49.805, top: 25.391, width: 13.965, height: 15.918, soundSrc: null, title: "Track 4" },
  { id: "upper-lateral-right", image: "/images/mouth/tooth-05.webp", left: 63.672, top: 27.148, width: 8.496,  height: 12.207, soundSrc: null, title: "Track 5" },
  { id: "upper-canine-right",  image: "/images/mouth/tooth-06.webp", left: 71.875, top: 27.148, width: 7.91,   height: 13.77,  soundSrc: null, title: "Track 6" },

  // --- Lower teeth, left to right ---
  { id: "lower-left-3",  image: "/images/mouth/tooth-07.webp", left: 25.195, top: 61.719, width: 7.91,  height: 12.793, soundSrc: null, title: "Track 7" },
  { id: "lower-left-2",  image: "/images/mouth/tooth-08.webp", left: 32.812, top: 63.477, width: 8.398, height: 12.207, soundSrc: null, title: "Track 8" },
  { id: "lower-left-1",  image: "/images/mouth/tooth-09.webp", left: 41.211, top: 63.477, width: 8.691, height: 13.184, soundSrc: null, title: "Track 9" },
  { id: "lower-right-1", image: "/images/mouth/tooth-10.webp", left: 49.023, top: 65.43,  width: 8.398, height: 12.598, soundSrc: null, title: "Track 10" },
  { id: "lower-right-2", image: "/images/mouth/tooth-11.webp", left: 57.031, top: 63.867, width: 8.496, height: 12.598, soundSrc: null, title: "Track 11" },
  { id: "lower-right-3", image: "/images/mouth/tooth-12.webp", left: 65.234, top: 61.133, width: 8.105, height: 13.965, soundSrc: null, title: "Track 12" },
];
