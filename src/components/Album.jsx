/* =============================================================================
   Album.jsx
   One album below the mouth: its cover, title and list of tracks,
   each one with its WAV and MP3 downloads.
   It only appears after its tooth has been knocked out.
   ============================================================================= */

import Image from "next/image";

export default function Album({ album = null }) {
  // Nothing to show without an album
  if (!album) return null;

  return (
    <section id={album.id} className="album">
      <div className="album__cover">
        {/* `fill` makes the image cover its square parent box */}
        <Image src={album.coverSrc} alt={`${album.title} cover art`} fill sizes="(min-width: 768px) 50vw, 100vw" />
      </div>

      <div className="album__info">
        <h2 className="album__title">{album.title}</h2>

        <ol className="album__tracks">
          {album.tracks.map((track, index) => (
            <li key={track.title} className="album__track">
              {/* 1 -> "01". Hidden from screen readers: the <ol> already counts */}
              <span className="album__track-number" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="album__track-title">{track.title}</span>
              {/* aria-label adds the song name, so screen readers don't just say "WAV" */}
              <span className="album__track-downloads">
                <a href={track.wav} download aria-label={`Download ${track.title} in WAV`}>
                  WAV
                </a>
                <a href={track.mp3} download aria-label={`Download ${track.title} in MP3 320`}>
                  MP3 320
                </a>
              </span>
              <span className="album__track-duration">{track.duration}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
