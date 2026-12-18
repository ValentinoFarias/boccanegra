/* =============================================================================
   site.js
   Placeholder content for the home page. Everything here is temporary and
   lives in one file so it can later be swapped for a CMS (e.g. Payload)
   without touching any component — only page.jsx would change.
   ============================================================================= */

// Basic band info used by the navbar, hero, about section and footer
export const band = {
  name: "Boccanegra",
  tagline: "Placeholder tagline — one line about how the band sounds.",
  // Each string is one paragraph of the bio
  bio: [
    "Placeholder bio. Who the band is, where it comes from and how it started. Two or three sentences are enough here.",
    "Second paragraph: the sound, the influences, what a live show feels like. Replace this with the real story.",
  ],
  // Replace with the real contact / booking address
  email: "hello@example.com",
};

// The release shown in the "Latest release" section
export const release = {
  title: "Untitled",
  type: "EP",
  year: "2027",
  description:
    "Placeholder description of the release — a short line about the record, where it was recorded or what it is about.",
  // Path to the cover inside /public, e.g. "/images/cover.jpg".
  // While it is null, a styled placeholder is shown instead.
  coverSrc: null,
  // Streaming links — swap the "#" for the real URLs
  links: [
    { label: "Spotify", href: "#" },
    { label: "Apple Music", href: "#" },
    { label: "Bandcamp", href: "#" },
    { label: "YouTube", href: "#" },
  ],
};

// Upcoming shows. Dates use the YYYY-MM-DD format.
export const shows = [
  { id: 1, date: "2027-02-12", city: "London", venue: "Venue TBC", ticketUrl: "#", isSoldOut: false },
  { id: 2, date: "2027-02-20", city: "Madrid", venue: "Venue TBC", ticketUrl: "#", isSoldOut: false },
  { id: 3, date: "2027-03-06", city: "Berlin", venue: "Venue TBC", ticketUrl: "#", isSoldOut: true },
];

// Social profiles listed in the footer
export const socials = [
  { label: "Instagram", href: "#" },
  { label: "Spotify", href: "#" },
  { label: "Bandcamp", href: "#" },
  { label: "YouTube", href: "#" },
];
