/* =============================================================================
   Shows.jsx
   "Live" section: a list of upcoming shows with date, city, venue and a
   ticket link (or a "Sold out" label).
   ============================================================================= */

// Turn "2027-02-12" into { day: "12", month: "Feb" } for display.
// The date is read as UTC so the day never shifts because of a timezone.
function formatShowDate(isoDate) {
  const date = new Date(`${isoDate}T00:00:00Z`);

  return {
    day: date.toLocaleDateString("en-GB", { day: "2-digit", timeZone: "UTC" }),
    month: date.toLocaleDateString("en-GB", { month: "short", timeZone: "UTC" }),
  };
}

export default function Shows({ shows = [] }) {
  return (
    <section id="shows" className="home__section">
      <span className="home__section-label">02 — Live</span>
      <h2 className="home__section-title">Shows</h2>

      {/* Friendly message when no dates are announced yet */}
      {shows.length === 0 ? (
        <p className="home__shows-empty">No shows announced yet. Check back soon.</p>
      ) : (
        <ul className="home__shows-list">
          {shows.map((show) => {
            const { day, month } = formatShowDate(show.date);

            return (
              <li key={show.id} className="home__shows-row">
                {/* <time> tells browsers and search engines the exact date */}
                <time dateTime={show.date} className="home__shows-date">
                  <span className="home__shows-day">{day}</span>
                  <span className="home__shows-month">{month}</span>
                </time>

                <div className="home__shows-place">
                  <span className="home__shows-city">{show.city}</span>
                  <span className="home__shows-venue">{show.venue}</span>
                </div>

                {show.isSoldOut ? (
                  <span className="home__shows-sold-out">Sold out</span>
                ) : (
                  <a
                    href={show.ticketUrl}
                    className="home__shows-ticket"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tickets
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
