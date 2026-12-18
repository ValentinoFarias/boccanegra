/* =============================================================================
   Hero.jsx
   Full-screen opening section: "out now" line, giant band name, tagline
   and the two main calls to action.
   ============================================================================= */

export default function Hero({ bandName = "Boccanegra", tagline = "", release = null }) {
  return (
    <section id="top" className="home__hero">
      {/* Only show the "out now" line when there is a release to talk about */}
      {release && (
        <p className="home__hero-eyebrow">
          New {release.type} out now — {release.title}
        </p>
      )}

      <h1 className="home__hero-title">{bandName}</h1>

      <div className="home__hero-bottom">
        {tagline && <p className="home__hero-tagline">{tagline}</p>}

        <div className="home__hero-actions">
          <a href="#music" className="home__hero-cta">
            Listen
          </a>
          <a href="#shows" className="home__hero-cta home__hero-cta--ghost">
            Live dates
          </a>
        </div>
      </div>
    </section>
  );
}
