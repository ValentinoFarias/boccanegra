/* =============================================================================
   albums.js
   The albums, EPs and singles hidden behind the teeth. A tooth opens an album when it has the
   same id in its albumId (see teeth.js).

   - coverSrc: the cover, inside /public/images/albums
   - tracks:   in the order they are shown on the page
   - group:    (optional) subheading above the track. Tracks of the same group go together
   - duration: (optional) length of the track
   - mp3 / wav: the download links (MP3 at 320 kbps, WAV is the original master).
                Songs that are both on the EP and a single share the same file
                wav is optional: without it, only the MP3 link is shown
   - video:    (optional) the music video on Vimeo. embedUrl is the src of the
                iframe that Vimeo gives, posterSrc is the image shown before playing
   ============================================================================= */

// The WAV masters are too heavy for the website, so they live in the
// downloads section (Releases) of the GitHub repository
const WAV_URL = "https://github.com/ValentinoFarias/boccanegra/releases/download/masters";

export const albums = [
  {
    id: "drugs-and-candy",
    title: "Drugs and Candy",
    coverSrc: "/images/albums/drugs-and-candy.webp",
    // Same order as on Spotify. Some titles have small spelling fixes
    tracks: [
      { title: "My Teddy Bear", duration: "2:46", mp3: "/audio/drugs-and-candy/my-teddy-bear.mp3", wav: `${WAV_URL}/my-teddy-bear.wav` },
      { title: "Don't Turn Off the Lights", duration: "2:59", mp3: "/audio/drugs-and-candy/dont-turn-off-the-lights.mp3", wav: `${WAV_URL}/dont-turn-off-the-lights.wav` },
      { title: "Let Me Play With You", duration: "3:08", mp3: "/audio/drugs-and-candy/let-me-play-with-you.mp3", wav: `${WAV_URL}/let-me-play-with-you.wav` },
      { title: "I Sit Alone at School", duration: "2:39", mp3: "/audio/drugs-and-candy/i-sit-alone-at-school.mp3", wav: `${WAV_URL}/i-sit-alone-at-school.wav` },
      { title: "A Love Story", duration: "3:04", mp3: "/audio/drugs-and-candy/a-love-story.mp3", wav: `${WAV_URL}/a-love-story.wav` },
      { title: "Magoo", duration: "4:02", mp3: "/audio/drugs-and-candy/magoo.mp3", wav: `${WAV_URL}/magoo.wav` },
      { title: "I've Won the Game", duration: "3:18", mp3: "/audio/drugs-and-candy/ive-won-the-game.mp3", wav: `${WAV_URL}/ive-won-the-game.wav` },
      { title: "Los Días de Locura", duration: "1:44", mp3: "/audio/drugs-and-candy/los-dias-de-locura.mp3", wav: `${WAV_URL}/los-dias-de-locura.wav` },
      { title: "The Water's Field", duration: "4:19", mp3: "/audio/drugs-and-candy/the-waters-field.mp3", wav: `${WAV_URL}/the-waters-field.wav` },
      { title: "El Río Se Robó la Pelota", duration: "2:05", mp3: "/audio/drugs-and-candy/el-rio-se-robo-la-pelota.mp3", wav: `${WAV_URL}/el-rio-se-robo-la-pelota.wav` },
    ],
  },
  {
    id: "she-got-the-fire",
    title: "She Got the Fire",
    coverSrc: "/images/albums/she-got-the-fire.webp",
    tracks: [
      { title: "Don't You Feel So Special", duration: "4:16", mp3: "/audio/she-got-the-fire/dont-you-feel-so-special.mp3", wav: `${WAV_URL}/dont-you-feel-so-special.wav` },
      { title: "You Better Love Me Now", duration: "3:16", mp3: "/audio/she-got-the-fire/you-better-love-me-now.mp3", wav: `${WAV_URL}/you-better-love-me-now.wav` },
      { title: "She Got the Fire", duration: "4:30", mp3: "/audio/she-got-the-fire/she-got-the-fire.mp3", wav: `${WAV_URL}/she-got-the-fire.wav` },
      { title: "I Call You but You're Not Around", duration: "3:20", mp3: "/audio/she-got-the-fire/i-call-you-but-youre-not-around.mp3", wav: `${WAV_URL}/i-call-you-but-youre-not-around.wav` },
      { title: "You Got Me in Your Pocket", duration: "2:53", mp3: "/audio/she-got-the-fire/you-got-me-in-your-pocket.mp3", wav: `${WAV_URL}/you-got-me-in-your-pocket.wav` },
    ],
  },
  {
    id: "you-better-love-me-now",
    title: "You Better Love Me Now",
    coverSrc: "/images/albums/you-better-love-me-now.webp",
    tracks: [
      { title: "You Better Love Me Now", duration: "3:16", mp3: "/audio/she-got-the-fire/you-better-love-me-now.mp3", wav: `${WAV_URL}/you-better-love-me-now.wav` },
    ],
  },
  {
    id: "dont-you-feel-so-special",
    title: "Don't You Feel So Special",
    coverSrc: "/images/albums/dont-you-feel-so-special.webp",
    video: {
      title: "Don't You Feel So Special",
      embedUrl: "https://player.vimeo.com/video/508034405?h=ae0737980a",
      posterSrc: "https://i.vimeocdn.com/video/1051488630-f517635c24c09490f66f8c612c238d5930b4183adb9da7a3e3cb6e2a76bd4db7-d_1280",
    },
    tracks: [
      { title: "Don't You Feel So Special", duration: "4:16", mp3: "/audio/she-got-the-fire/dont-you-feel-so-special.mp3", wav: `${WAV_URL}/dont-you-feel-so-special.wav` },
    ],
  },
  {
    id: "you",
    title: "You",
    coverSrc: "/images/albums/you.webp",
    tracks: [
      { title: "You", duration: "4:05", mp3: "/audio/you/you.mp3", wav: `${WAV_URL}/you.wav` },
    ],
  },
  {
    id: "colors",
    title: "Colors",
    coverSrc: "/images/albums/colors-cover.webp",
    tracks: [
      { title: "Colors", duration: "4:10", mp3: "/audio/colors/colors.mp3", wav: `${WAV_URL}/colors.wav` },
    ],
  },
  {
    id: "instrumentals",
    title: "Instrumentals",
    coverSrc: "/images/albums/instrumentals.webp",
    tracks: [
      { group: "Orchestral", title: "Obertura", duration: "2:37", mp3: "/audio/instrumentals/obertura.mp3", wav: `${WAV_URL}/obertura.wav` },
      { group: "Orchestral", title: "Primer Acto", duration: "2:02", mp3: "/audio/instrumentals/primer-acto.mp3", wav: `${WAV_URL}/primer-acto.wav` },
      { group: "Orchestral", title: "Entreacto", duration: "2:14", mp3: "/audio/instrumentals/entreacto.mp3", wav: `${WAV_URL}/entreacto.wav` },
      { group: "Orchestral", title: "Finale", duration: "2:09", mp3: "/audio/instrumentals/finale.mp3", wav: `${WAV_URL}/finale.wav` },
      { group: "Piano", title: "El Río Se Robó la Pelota (Demo)", duration: "2:20", mp3: "/audio/instrumentals/el-rio-se-robo-la-pelota-demo.mp3", wav: `${WAV_URL}/el-rio-se-robo-la-pelota-demo.wav` },
      { group: "Piano", title: "El Retorno", duration: "1:26", mp3: "/audio/instrumentals/el-retorno.mp3", wav: `${WAV_URL}/el-retorno.wav` },
      { group: "Experimental", title: "Lullaby", duration: "1:49", mp3: "/audio/instrumentals/lullaby.mp3", wav: `${WAV_URL}/lullaby.wav` },
      { group: "Experimental", title: "El Río Devolvió la Pelota", duration: "1:57", mp3: "/audio/instrumentals/el-rio-devolvio-la-pelota.mp3", wav: `${WAV_URL}/el-rio-devolvio-la-pelota.wav` },
      { group: "Experimental", title: "El Matrimonio de los Topos", duration: "2:07", mp3: "/audio/instrumentals/el-matrimonio-de-los-topos.mp3", wav: `${WAV_URL}/el-matrimonio-de-los-topos.wav` },
      { group: "Strings", title: "Altura", duration: "2:35", mp3: "/audio/instrumentals/altura.mp3", wav: `${WAV_URL}/altura.wav` },
      { group: "Strings", title: "Buclecanon", duration: "0:56", mp3: "/audio/instrumentals/buclecanon.mp3", wav: `${WAV_URL}/buclecanon.wav` },
    ],
  },
  {
    id: "demos",
    title: "Demos",
    coverSrc: "/images/albums/demos-cover.webp",
    tracks: [
      // Only exists as an MP3: there is no WAV master of this one
      { title: "I Don't Feel Tired (I'd Walk With You)", duration: "4:05", mp3: "/audio/demos/i-dont-feel-tired.mp3" },
      { title: "Pequeña de Anarcomar", duration: "3:16", mp3: "/audio/demos/pequena-de-anarcomar.mp3", wav: `${WAV_URL}/pequena-de-anarcomar.wav` },
    ],
  },
  // --- Released as Valentino Farias ---
  {
    id: "rings-and-coats",
    title: "Rings and Coats",
    coverSrc: "/images/albums/rings-and-coats.webp",
    tracks: [
      { title: "Rings and Coats", duration: "4:19", mp3: "/audio/rings-and-coats/rings-and-coats.mp3", wav: `${WAV_URL}/rings-and-coats.wav` },
    ],
  },
  {
    id: "love-days",
    title: "Love Days",
    coverSrc: "/images/albums/love-days.webp",
    tracks: [
      { title: "Love Days", duration: "3:42", mp3: "/audio/love-days/love-days.mp3", wav: `${WAV_URL}/love-days.wav` },
    ],
  },
];
