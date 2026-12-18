/* =============================================================================
   layout.jsx  (root layout of the public site)
   Loads the fonts, sets the page metadata and imports the global stylesheet.
   It lives inside the (site) route group so a (payload) group with its own
   root layout can be added later without moving anything.
   ============================================================================= */

import { Archivo, Space_Mono } from "next/font/google";
import "@/assets/css/style.css";

// Archivo is a variable font. Besides the weight, we also load its "wdth"
// (width) axis so the CSS can squeeze it into condensed, poster-style titles.
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

// Space Mono is not a variable font, so each weight has to be listed
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
  display: "swap",
});

// Text shown in the browser tab and in search results
export const metadata = {
  title: "Boccanegra",
  description: "Official website of Boccanegra — music, live dates and contact.",
};

// Colours the mobile browser bar to match the black background
export const viewport = {
  themeColor: "#0a0a0a",
};

export default function SiteLayout({ children }) {
  return (
    // The font classes create the --font-archivo and --font-space-mono
    // variables that style.css uses in :root
    <html lang="en" className={`${archivo.variable} ${spaceMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
