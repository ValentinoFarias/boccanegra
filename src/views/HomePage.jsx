/* =============================================================================
   HomePage.jsx
   Page-level composition for the home page: the black mouth, and below it the
   albums that get unlocked when their teeth are knocked out.
   (Navbar, Hero, Release, Shows, About and Footer are kept in
   /components but are not used for now.)
   ============================================================================= */

"use client";

import { useState } from "react";
import Album from "@/components/Album";
import Mouth from "@/components/Mouth";

export default function HomePage({ teeth = [], albums = [] }) {
  // Albums whose tooth has fallen, newest first (empty = nothing below the mouth)
  const [unlockedAlbums, setUnlockedAlbums] = useState([]);

  // Put the album at the top of the list. If it was already there (the teeth
  // grew back and it was clicked again) remove the old one, so it isn't repeated
  function unlockAlbum(album) {
    setUnlockedAlbums((current) => [album, ...current.filter((item) => item.id !== album.id)]);
  }

  return (
    <main>
      <Mouth teeth={teeth} albums={albums} latestAlbum={unlockedAlbums[0]} onAlbumUnlock={unlockAlbum} />
      {unlockedAlbums.map((album) => (
        <Album key={album.id} album={album} />
      ))}
    </main>
  );
}
