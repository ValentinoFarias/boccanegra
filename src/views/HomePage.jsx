/* =============================================================================
   HomePage.jsx
   Page-level composition for the home page. The site is intentionally
   minimal: the home page is only the black mouth with clickable teeth.
   (Navbar, Hero, Release, Shows, About and Footer are kept in
   /components but are not used for now.)
   ============================================================================= */

import Mouth from "@/components/Mouth";

export default function HomePage({ teeth = [] }) {
  return <Mouth teeth={teeth} />;
}
