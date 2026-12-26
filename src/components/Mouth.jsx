/* =============================================================================
   Mouth.jsx
   The whole home page: the black mouth with 12 clickable teeth.

   How it works (layers, bottom to top):
   1. mouth-base.webp  -> the mouth with the 12 front teeth already removed
                          (only the black gums are left where they were)
   2. 12 tooth images  -> each tooth is a <button> placed on top, exactly
                          where it belongs, so together they rebuild the mouth

   When a tooth is clicked it falls off the screen,
   revealing the empty gum underneath. When all 12 have fallen, they grow
   back after a short pause.
   ============================================================================= */

"use client";

import { useState } from "react";

// How long to wait (ms) before the teeth grow back once all have fallen
const REGROW_DELAY = 1500;

export default function Mouth({ teeth = [] }) {
  // List of tooth ids that have already fallen
  const [fallenIds, setFallenIds] = useState([]);

  // ---------------------------------------------------------------------------
  // FALL ANIMATION
  // ---------------------------------------------------------------------------

  // Makes the tooth wobble, then drop off the screen while spinning
  function animateFall(toothElement) {
    // Respect users who asked their system for less motion: just fade out
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      return toothElement.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" }).finished;
    }

    // Random spin and sideways drift so every fall looks a bit different
    const spin = (Math.random() * 120 + 60) * (Math.random() < 0.5 ? -1 : 1);
    const drift = (Math.random() - 0.5) * 30; // in vw

    return toothElement.animate(
      [
        // 1. Loosen: a small wobble in place
        { transform: "translate(0, 0) rotate(0deg)", offset: 0 },
        { transform: "translate(0, 0) rotate(-6deg)", offset: 0.08 },
        { transform: "translate(0, 0) rotate(5deg)", offset: 0.16 },
        { transform: "translate(0, 0) rotate(0deg)", offset: 0.22 },
        // 2. Fall: accelerate down past the bottom of the screen
        { transform: `translate(${drift}vw, 110vh) rotate(${spin}deg)`, offset: 1 },
      ],
      {
        duration: 1400,
        // ease-in curve feels like gravity (slow start, fast end)
        easing: "cubic-bezier(0.55, 0, 0.9, 0.45)",
        fill: "forwards",
      }
    ).finished;
  }

  // ---------------------------------------------------------------------------
  // CLICK HANDLER
  // ---------------------------------------------------------------------------

  async function handleToothClick(event, tooth) {
    // Ignore clicks on a tooth that is already falling or gone
    if (fallenIds.includes(tooth.id)) return;

    // Mark it as fallen right away so it can't be clicked twice
    const newFallenIds = [...fallenIds, tooth.id];
    setFallenIds(newFallenIds);

    await animateFall(event.currentTarget);

    // When the last tooth has fallen, let them all grow back
    if (newFallenIds.length === teeth.length) {
      setTimeout(regrowTeeth, REGROW_DELAY);
    }
  }

  // Brings every tooth back to its place with a soft fade in
  function regrowTeeth() {
    const toothButtons = document.querySelectorAll(".mouth__tooth");
    toothButtons.forEach((button) => {
      // Cancel the "fill: forwards" fall so the tooth returns to its place
      button.getAnimations().forEach((animation) => animation.cancel());
      button.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease-out" });
    });
    setFallenIds([]);
  }

  // ---------------------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------------------

  return (
    <main className="mouth">
      <h1 className="mouth__title">Boccanegra</h1>

      <div className="mouth__stage">
        {/* Layer 1: the mouth without the front teeth */}
        <img className="mouth__base" src="/images/mouth/mouth-base.webp" alt="" width="1024" height="1024" />

        {/* Layer 2: one button per tooth, placed with % so it scales */}
        {teeth.map((tooth) => (
          <button
            key={tooth.id}
            type="button"
            className="mouth__tooth"
            style={{
              left: `${tooth.left}%`,
              top: `${tooth.top}%`,
              width: `${tooth.width}%`,
              height: `${tooth.height}%`,
            }}
            onClick={(event) => handleToothClick(event, tooth)}
            disabled={fallenIds.includes(tooth.id)}
            aria-label={`Drop ${tooth.title}`}
          >
            <img src={tooth.image} alt="" draggable="false" />
          </button>
        ))}
      </div>
    </main>
  );
}
