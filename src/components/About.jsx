/* =============================================================================
   About.jsx
   Short band bio. Each string in the `bio` array becomes one paragraph.
   ============================================================================= */

export default function About({ bio = [] }) {
  // Nothing to show without a bio
  if (bio.length === 0) return null;

  return (
    <section id="about" className="home__section">
      <span className="home__section-label">03 — About</span>

      <div className="home__about-grid">
        <h2 className="home__section-title home__about-title">The band</h2>

        <div className="home__about-text">
          {bio.map((paragraph, index) => (
            // The bio never changes order, so the index is a safe key here
            <p key={index} className="home__about-paragraph">
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
