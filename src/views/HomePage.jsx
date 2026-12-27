/* =============================================================================
   HomePage.jsx
   Page-level composition for the home page: the black mouth, and below it the
   albums that get unlocked when their teeth are knocked out.
   It also remembers which song is playing, shared by the player and the albums.
   (Navbar, Hero, Release, Shows, About and Footer are kept in
   /components but are not used for now.)
   ============================================================================= */

"use client";

import { useState } from "react";
import Album from "@/components/Album";
import Mouth from "@/components/Mouth";
import Player from "@/components/Player";

export default function HomePage({ teeth = [], albums = [] }) {
  // Albums whose tooth has fallen, newest first (empty = nothing below the mouth)
  const [unlockedAlbums, setUnlockedAlbums] = useState([]);

  // The chosen song: its album and its position in the track list (null = none yet)
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Put the album at the top of the list. If it was already there (the teeth
  // grew back and it was clicked again) remove the old one, so it isn't repeated
  function unlockAlbum(album) {
    setUnlockedAlbums((current) => [album, ...current.filter((item) => item.id !== album.id)]);
  }

  // Click on a song: play it, or pause / resume it if it was already chosen
  function handleSongClick(album, trackIndex) {
    const isSameSong = currentSong?.album.id === album.id && currentSong.trackIndex === trackIndex;

    if (isSameSong) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong({ album, trackIndex });
      setIsPlaying(true);
    }
  }

  // Jump inside the same album: 1 = next song, -1 = previous song.
  // Returns false when there is no song there (start or end of the album)
  function changeSong(step) {
    const newIndex = currentSong.trackIndex + step;
    if (!currentSong.album.tracks[newIndex]) return false;

    setCurrentSong({ album: currentSong.album, trackIndex: newIndex });
    setIsPlaying(true);
    return true;
  }

  return (
    <main>
      {currentSong && (
        <Player
          track={currentSong.album.tracks[currentSong.trackIndex]}
          isPlaying={isPlaying}
          onPlayingChange={setIsPlaying}
          onPrevious={() => changeSong(-1)}
          onNext={() => changeSong(1)}
          hasNext={currentSong.trackIndex < currentSong.album.tracks.length - 1}
        />
      )}

      <Mouth teeth={teeth} albums={albums} latestAlbum={unlockedAlbums[0]} onAlbumUnlock={unlockAlbum} />
      {unlockedAlbums.map((album) => (
        <Album
          key={album.id}
          album={album}
          // Position of the chosen song, only for the album it belongs to
          currentTrackIndex={currentSong?.album.id === album.id ? currentSong.trackIndex : null}
          isPlaying={isPlaying}
          onSongClick={handleSongClick}
          // The music stops when a video starts
          onVideoOpen={() => setIsPlaying(false)}
        />
      ))}
    </main>
  );
}
