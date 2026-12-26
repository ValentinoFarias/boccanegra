/* =============================================================================
   HomePage.jsx
   Page-level composition for the home page: the black mouth, and below it the
   album that gets unlocked when its tooth is knocked out.
   (Navbar, Hero, Release, Shows, About and Footer are kept in
   /components but are not used for now.)
   ============================================================================= */

"use client";

import { useState } from "react";
import Album from "@/components/Album";
import Mouth from "@/components/Mouth";

export default function HomePage({ teeth = [], albums = [] }) {
  // The album whose tooth has fallen (null = nothing to show below the mouth)
  const [unlockedAlbum, setUnlockedAlbum] = useState(null);

  return (
    <main>
      <Mouth teeth={teeth} albums={albums} unlockedAlbum={unlockedAlbum} onAlbumUnlock={setUnlockedAlbum} />
      <Album album={unlockedAlbum} />
    </main>
  );
}
