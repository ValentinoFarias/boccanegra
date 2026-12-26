/* =============================================================================
   albums.js
   The albums, EPs and singles hidden behind the teeth. A tooth opens an album when it has the
   same id in its albumId (see teeth.js).

   - coverSrc: the cover, inside /public/images/albums
   - tracks:   in the order they are shown on the page
   - duration: (optional) length of the track
   - src:      (optional) the audio file. Not used yet, ready for a future player
   ============================================================================= */

export const albums = [
  {
    id: "drugs-and-candy",
    title: "Drugs and Candy",
    coverSrc: "/images/albums/drugs-and-candy.webp",
    // Same order and titles as on Spotify
    tracks: [
      { title: "My Teddy Bear", duration: "2:46", src: "/audio/drugs-and-candy/my-teddy-bear.mp3" },
      { title: "Don't Turn Off the Lights", duration: "2:59", src: "/audio/drugs-and-candy/dont-turn-off-the-lights.mp3" },
      { title: "Let Me Play With You", duration: "3:08", src: "/audio/drugs-and-candy/let-me-play-with-you.mp3" },
      { title: "I Sit Alone At School", duration: "2:39", src: "/audio/drugs-and-candy/i-sit-alone-at-school.mp3" },
      { title: "A Love Story", duration: "3:04", src: "/audio/drugs-and-candy/a-love-story.mp3" },
      { title: "Magoo", duration: "4:02", src: "/audio/drugs-and-candy/magoo.mp3" },
      { title: "I've Won the Game", duration: "3:18", src: "/audio/drugs-and-candy/ive-won-the-game.mp3" },
      { title: "Los Días de Locura", duration: "1:44", src: "/audio/drugs-and-candy/los-dias-de-locura.mp3" },
      { title: "The Water's Field", duration: "4:19", src: "/audio/drugs-and-candy/the-waters-field.mp3" },
      { title: "El Río Se Robo la Pelota", duration: "2:05", src: "/audio/drugs-and-candy/el-rio-se-robo-la-pelota.mp3" },
    ],
  },
  {
    id: "she-got-the-fire",
    title: "She got the fire",
    coverSrc: "/images/albums/she-got-the-fire.webp",
    tracks: [
      { title: "Don't You Feel so Special", duration: "4:16" },
      { title: "You Better Love Me Now", duration: "3:16" },
      { title: "She Got the Fire", duration: "4:30" },
      { title: "I Call You but You're Not Around", duration: "3:20" },
      { title: "You Got Me In Your Pocket", duration: "2:53" },
    ],
  },
  {
    id: "you-better-love-me-now",
    title: "You Better Love Me Now",
    coverSrc: "/images/albums/you-better-love-me-now.webp",
    tracks: [
      { title: "You Better Love Me Now", duration: "3:16" },
    ],
  },
  {
    id: "dont-you-feel-so-special",
    title: "Don't You Feel so Special",
    coverSrc: "/images/albums/dont-you-feel-so-special.webp",
    tracks: [
      { title: "Don't You Feel so Special", duration: "4:16" },
    ],
  },
  {
    id: "you",
    title: "You",
    coverSrc: "/images/albums/you.webp",
    tracks: [
      { title: "You", duration: "4:05" },
    ],
  },
  {
    id: "colors",
    title: "Colors",
    // TODO: low quality cover (from a screenshot) and missing duration
    coverSrc: "/images/albums/colors.webp",
    tracks: [
      { title: "Colors" },
    ],
  },
];
