/* =============================================================================
   PlayerIcon.jsx
   The icons of the music player, used by Player.jsx and Album.jsx.
   They take the text colour of their parent (currentColor).
   ============================================================================= */

// The shape of each icon, drawn on a 16 x 16 grid
const SHAPES = {
  play: "M4 2l10 6-10 6z",
  pause: "M3 2h4v12H3zM9 2h4v12H9z",
  previous: "M2 2h2v12H2zM14 2v12L5 8z",
  next: "M12 2h2v12h-2zM2 2l9 6-9 6z",
};

export default function PlayerIcon({ name }) {
  return (
    <svg viewBox="0 0 16 16" width="1em" height="1em" fill="currentColor" aria-hidden="true">
      <path d={SHAPES[name]} />
    </svg>
  );
}
