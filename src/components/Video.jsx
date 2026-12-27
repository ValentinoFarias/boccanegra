/* =============================================================================
   Video.jsx
   The music video of an album. It has three moments:
   1. "poster"  -> only an image with a play icon. The Vimeo player is heavy,
                   so it loads when the image is clicked
   2. "playing" -> the Vimeo player
   3. "ended"   -> the band's logo, instead of the videos that Vimeo recommends.
                   Clicking it plays the video again
   ============================================================================= */

"use client";

import { useEffect, useRef, useState } from "react";
import PlayerIcon from "@/components/PlayerIcon";

const VIMEO_ORIGIN = "https://player.vimeo.com";

export default function Video({ video, isMusicPlaying, onOpen }) {
  // "poster", "playing" or "ended"
  const [status, setStatus] = useState("poster");
  const iframeRef = useRef(null);

  // When a song starts, close the video so they don't sound at the same time
  useEffect(() => {
    if (isMusicPlaying) setStatus("poster");
  }, [isMusicPlaying]);

  // The Vimeo player lives in another website, so we talk to it with messages:
  // when it is ready we ask it to tell us when the video finishes
  useEffect(() => {
    if (status !== "playing") return;

    function handleMessage(event) {
      // Ignore messages that don't come from this video
      if (event.origin !== VIMEO_ORIGIN || event.source !== iframeRef.current?.contentWindow) return;

      // Vimeo sends its messages as text
      const message = typeof event.data === "string" ? JSON.parse(event.data) : event.data;

      if (message.event === "ready") {
        event.source.postMessage({ method: "addEventListener", value: "ended" }, VIMEO_ORIGIN);
      }

      // Removing the player also leaves full screen
      if (message.event === "ended") setStatus("ended");
    }

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [status]);

  function playVideo() {
    onOpen(); // pauses the music
    setStatus("playing");
  }

  return (
    <div className="video">
      {status === "poster" && (
        <button type="button" className="video__poster" onClick={playVideo} aria-label={`Play ${video.title} music video`}>
          <img src={video.posterSrc} alt="" loading="lazy" />
          <span className="video__icon">
            <PlayerIcon name="play" />
          </span>
        </button>
      )}

      {status === "playing" && (
        // autoplay: the user has already clicked play. dnt: Vimeo doesn't track the visitor
        <iframe
          ref={iframeRef}
          src={`${video.embedUrl}&autoplay=1&dnt=1`}
          title={`${video.title} music video`}
          allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      )}

      {status === "ended" && (
        <button type="button" className="video__end" onClick={playVideo} aria-label={`Play ${video.title} music video again`}>
          <img src="/images/logo.webp" alt="" width="534" height="221" />
        </button>
      )}
    </div>
  );
}
