/* =============================================================================
   Album.jsx
   One album below the mouth: its cover, title and list of tracks,
   each one with its WAV and MP3 downloads. Clicking a track plays it.
   It only appears after its tooth has been knocked out.
   ============================================================================= */

import { Fragment } from "react";
import Image from "next/image";
import PlayerIcon from "@/components/PlayerIcon";
import Video from "@/components/Video";

export default function Album({ album = null, currentTrackIndex = null, isPlaying = false, onSongClick, onVideoOpen }) {
  // Nothing to show without an album
  if (!album) return null;

  // True while one of its songs is sounding: the cover gets its colours back
  const isAlbumPlaying = isPlaying && currentTrackIndex !== null;

  return (
    <section id={album.id} className={`album ${isAlbumPlaying ? "album--playing" : ""}`}>
      <div className="album__cover">
        {/* `fill` makes the image cover its square parent box */}
        <Image src={album.coverSrc} alt={`${album.title} cover art`} fill sizes="(min-width: 768px) 50vw, 100vw" />
      </div>

      <div className="album__info">
        <h2 className="album__title">{album.title}</h2>

        {/* Heading of the WAV and MP3 columns. Hidden from screen readers because
            each link already says "Download" */}
        <div className="album__tracks-header" aria-hidden="true">
          <span className="album__tracks-heading">Download</span>
        </div>

        <ol className="album__tracks">
          {album.tracks.map((track, index) => {
            const isCurrent = index === currentTrackIndex;
            const isSounding = isCurrent && isPlaying;

            // Show the subheading only above the first track of each group
            const isNewGroup = track.group && track.group !== album.tracks[index - 1]?.group;

            return (
              <Fragment key={track.title}>
                {isNewGroup && (
                  <li className="album__group">
                    <h3 className="album__group-title">{track.group}</h3>
                  </li>
                )}

                <li className={`album__track ${isCurrent ? "album__track--current" : ""}`}>
                  <button
                    type="button"
                    className="album__track-play"
                    onClick={() => onSongClick(album, index)}
                    aria-label={`${isSounding ? "Pause" : "Play"} ${track.title}`}
                  >
                    {/* The number (1 -> "01") turns into an icon on hover (see CSS) */}
                    <span className="album__track-number">{String(index + 1).padStart(2, "0")}</span>
                    <span className="album__track-icon">
                      <PlayerIcon name={isSounding ? "pause" : "play"} />
                    </span>
                    <span className="album__track-title">{track.title}</span>
                  </button>
                  {/* aria-label adds the song name, so screen readers don't just say "WAV" */}
                  <span className="album__track-downloads">
                    {/* Some songs only exist as an MP3 */}
                    {track.wav && (
                      <a href={track.wav} download aria-label={`Download ${track.title} in WAV`}>
                        WAV
                      </a>
                    )}
                    <a href={track.mp3} download aria-label={`Download ${track.title} in MP3 320`}>
                      MP3 320
                    </a>
                  </span>
                  <span className="album__track-duration">{track.duration}</span>
                </li>
              </Fragment>
            );
          })}
        </ol>
      </div>

      {/* Only some albums have a music video */}
      {album.video && <Video video={album.video} isMusicPlaying={isPlaying} onOpen={onVideoOpen} />}
    </section>
  );
}
