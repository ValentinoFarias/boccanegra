/* =============================================================================
   Release.jsx
   "Latest release" section: cover art (or a placeholder), title, short
   description and the streaming links.
   ============================================================================= */

import Image from "next/image";

export default function Release({ release = null }) {
  // If there is no release yet, don't render the section at all
  if (!release) return null;

  return (
    <section id="music" className="home__section">
      <span className="home__section-label">01 — Latest release</span>

      <div className="home__release-grid">
        <div className="home__release-cover">
          {release.coverSrc ? (
            // `fill` makes the image cover its square parent box
            <Image
              src={release.coverSrc}
              alt={`${release.title} cover art`}
              fill
              sizes="(min-width: 1200px) 600px, (min-width: 768px) 50vw, 100vw"
              className="home__release-cover-image"
            />
          ) : (
            // Placeholder until the real artwork is added to /public
            <span className="home__release-cover-placeholder" aria-hidden="true">
              {release.title}
            </span>
          )}
        </div>

        <div className="home__release-info">
          <p className="home__release-meta">
            {release.type} · {release.year}
          </p>
          <h2 className="home__section-title home__release-title">{release.title}</h2>
          <p className="home__release-description">{release.description}</p>

          {/* Streaming links open in a new tab */}
          <ul className="home__release-links">
            {release.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="home__release-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
