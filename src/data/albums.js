/* =============================================================================
   albums.js
   The albums hidden behind the teeth. A tooth opens an album when it has the
   same id in its albumId (see teeth.js).

   - coverSrc: the cover, inside /public/images/albums
   - tracks:   in the order they are shown on the page
   - src:      the audio file. Not used yet, ready for a future player
   ============================================================================= */

export const albums = [
  {
    id: "drugs-and-candy",
    title: "Drugs and Candy",
    coverSrc: "/images/albums/drugs-and-candy.webp",
    // TODO: alphabetical for now — change it to the real album order
    tracks: [
      { title: "A love story", duration: "3:04", src: "/audio/drugs-and-candy/a-love-story.mp3" },
      { title: "Don't turn off the lights", duration: "2:59", src: "/audio/drugs-and-candy/dont-turn-off-the-lights.mp3" },
      { title: "El rio se robo la pelota", duration: "2:05", src: "/audio/drugs-and-candy/el-rio-se-robo-la-pelota.mp3" },
      { title: "I sit alone at school", duration: "2:39", src: "/audio/drugs-and-candy/i-sit-alone-at-school.mp3" },
      { title: "I've won the game", duration: "3:18", src: "/audio/drugs-and-candy/ive-won-the-game.mp3" },
      { title: "Let me play with you", duration: "3:08", src: "/audio/drugs-and-candy/let-me-play-with-you.mp3" },
      { title: "Los dias de locura", duration: "1:44", src: "/audio/drugs-and-candy/los-dias-de-locura.mp3" },
      { title: "Magoo", duration: "4:02", src: "/audio/drugs-and-candy/magoo.mp3" },
      { title: "My Teddy Bear", duration: "2:46", src: "/audio/drugs-and-candy/my-teddy-bear.mp3" },
      { title: "The water's field", duration: "4:19", src: "/audio/drugs-and-candy/the-waters-field.mp3" },
    ],
  },
];
