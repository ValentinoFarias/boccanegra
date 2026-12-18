/* =============================================================================
   Navbar.jsx
   Sticky top bar with the band wordmark and anchor links to each section.
   Server component: it has no state, so it doesn't need "use client".
   ============================================================================= */

// Default links — each one jumps to a section id on the home page
const defaultLinks = [
  { label: "Music", href: "#music" },
  { label: "Shows", href: "#shows" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

// `page` is used as the class prefix (e.g. "home" → "home__navbar"),
// so the same component can be styled differently on other pages later.
export default function Navbar({ page = "home", bandName = "Boccanegra", links = defaultLinks }) {
  return (
    <header className={`${page}__navbar`}>
      {/* The wordmark scrolls back to the top of the page */}
      <a href="#top" className={`${page}__navbar-logo`}>
        {bandName}
      </a>

      <nav aria-label="Main">
        <ul className={`${page}__navbar-links`}>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={`${page}__navbar-link`}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
