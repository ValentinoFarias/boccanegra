/* =============================================================================
   Mouth.jsx
   The whole home page: the black mouth with 12 clickable teeth.

   How it works (layers, bottom to top):
   1. mouth-base.webp  -> the mouth with the 12 front teeth already removed
                          (only the black gums are left where they were)
   2. 12 tooth images  -> each tooth is a <button> placed on top, exactly
                          where it belongs, so together they rebuild the mouth
   3. opening frames   -> a short "film" of the mouth opening, drawn on a
                          <canvas> that covers everything until it is open

   The mouth starts closed. It opens when the cursor touches the lips (or
   with a tap / Enter key) and then stays open until the page is reloaded.

   A tooth can hide an album (albumId in teeth.js): hovering it shows its name
   beside the mouth, and knocking it out unlocks the album below the mouth.
   Touch screens have no hover, so there the name shows above the mouth when the
   tooth is knocked out, and stays until the next one.

   When a tooth is clicked it falls off the screen,
   revealing the empty gum underneath. When all 12 have fallen, they grow
   back after a short pause.
   ============================================================================= */

"use client";

import { useEffect, useRef, useState } from "react";

// How long to wait (ms) before the teeth grow back once all have fallen
const REGROW_DELAY = 1500;

// The opening frames, made with scripts/extract-frames.sh.
// If you run the script again, update this number to match the files.
const FRAME_COUNT = 47;
const FRAME_SIZE = 640; // width and height of each frame, in px
const FRAME_DURATION = 33; // ms each frame stays on screen (about 30 per second)

// Builds the path of a frame. index 0 -> "/images/mouth/opening/frame-001.webp"
function getFrameSrc(index) {
  return `/images/mouth/opening/frame-${String(index + 1).padStart(3, "0")}.webp`;
}

export default function Mouth({ teeth = [], albums = [], latestAlbum = null, onAlbumUnlock }) {
  // List of tooth ids that have already fallen
  const [fallenIds, setFallenIds] = useState([]);

  // True only when the mouth is fully open and the teeth can be clicked
  const [isOpen, setIsOpen] = useState(false);

  // Id of the tooth being hovered, to show its album name (null = none)
  const [previewToothId, setPreviewToothId] = useState(null);

  // These change many times per second, so they are refs (no re-render needed)
  const canvasRef = useRef(null);
  const framesRef = useRef([]); // the loaded frame images
  const animationRef = useRef(null); // id of the running animation
  const hasStartedRef = useRef(false); // true once the mouth starts to open

  // Load every frame as soon as the page opens, so the film plays smoothly
  useEffect(() => {
    for (let i = 0; i < FRAME_COUNT; i++) {
      const image = new Image();
      image.src = getFrameSrc(i);
      framesRef.current[i] = image;
    }

    // Stop the animation if the component is removed
    return () => cancelAnimationFrame(animationRef.current);
  }, []);

  // ---------------------------------------------------------------------------
  // OPENING ANIMATION
  // ---------------------------------------------------------------------------

  function drawFrame(index) {
    const image = framesRef.current[index];
    // Skip a frame that has not loaded yet: the previous one stays on screen
    if (!image || !image.complete || image.naturalWidth === 0) return;
    canvasRef.current.getContext("2d").drawImage(image, 0, 0, FRAME_SIZE, FRAME_SIZE);
  }

  // Plays the film once, from closed to open, and then lets the teeth be clicked
  function openMouth() {
    // It only opens once, so ignore every hover or tap after the first one
    if (hasStartedRef.current) return;
    hasStartedRef.current = true;

    const lastFrame = FRAME_COUNT - 1;

    // Respect users who asked their system for less motion: skip the film
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsOpen(true);
      return;
    }

    const startTime = performance.now();

    function step(now) {
      // Work out the frame from the time passed, so speed is the same on any screen
      const framesPassed = Math.max(0, Math.floor((now - startTime) / FRAME_DURATION));
      const currentFrame = Math.min(framesPassed, lastFrame);
      drawFrame(currentFrame);

      if (currentFrame < lastFrame) {
        animationRef.current = requestAnimationFrame(step);
      } else {
        setIsOpen(true);
      }
    }

    animationRef.current = requestAnimationFrame(step);
  }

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

    // If this tooth hides an album: hide the name and unlock the section below
    const album = albums.find((item) => item.id === tooth.albumId);
    if (album) {
      setPreviewToothId(null);
      onAlbumUnlock(album);
    }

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
    <section className="mouth">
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
            // Show the album name of this tooth (keyboard focus counts too)
            onPointerEnter={() => setPreviewToothId(tooth.id)}
            onPointerLeave={() => setPreviewToothId(null)}
            onFocus={() => setPreviewToothId(tooth.id)}
            onBlur={() => setPreviewToothId(null)}
            disabled={!isOpen || fallenIds.includes(tooth.id)}
            aria-label={`Drop ${tooth.title}`}
          >
            <img src={tooth.image} alt="" draggable="false" />
          </button>
        ))}

        {/* Layer 3: the opening film. Hidden once the mouth is open.
            The <img> is the closed mouth, visible before any JavaScript runs */}
        <div className={`mouth__opening ${isOpen ? "mouth__opening--done" : ""}`}>
          <img src={getFrameSrc(0)} alt="" draggable="false" />
          <canvas ref={canvasRef} width={FRAME_SIZE} height={FRAME_SIZE} />

          {/* Invisible button over the lips: the only area that opens the mouth */}
          <button
            type="button"
            className="mouth__lips"
            onPointerEnter={openMouth}
            onClick={openMouth}
            aria-label="Open the mouth"
          />
        </div>
      </div>

      {/* Album names, in the dark areas beside the mouth. Each tooth has its own
          spot (nameSide and nameHeight in teeth.js). Always in the page
          (invisible) so they can fade in on hover. Hidden from screen readers:
          the name is read in the album section below */}
      {teeth.map((tooth) => {
        const album = albums.find((item) => item.id === tooth.albumId);

        // This tooth doesn't hide an album: no name to show
        if (!album) return null;

        const positionClasses = `mouth__album-name--${tooth.nameSide} mouth__album-name--${tooth.nameHeight}`;
        const visibleClass = previewToothId === tooth.id ? "mouth__album-name--visible" : "";

        return (
          <p key={tooth.id} className={`mouth__album-name ${positionClasses} ${visibleClass}`} aria-hidden="true">
            {album.title}
          </p>
        );
      })}

      {/* Touch screens only (see CSS): there is no hover there, so the name of the
          last unlocked album stays above the mouth. The key restarts its fade in
          with every new album. Hidden from screen readers: the link below says it */}
      {latestAlbum && (
        <p key={latestAlbum.id} className="mouth__unlocked-title" aria-hidden="true">
          {latestAlbum.title}
        </p>
      )}

      {/* Tells the user there is something below, once an album is unlocked */}
      {latestAlbum && (
        <a href={`#${latestAlbum.id}`} className="mouth__scroll-hint">
          {latestAlbum.title} ↓
        </a>
      )}
    </section>
  );
}
