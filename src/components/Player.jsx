/* =============================================================================
   Player.jsx
   The music player: a bar fixed at the top of the screen with previous,
   play / pause, next, a progress slider and the time.
   It appears when the first song is played. HomePage.jsx decides which song
   plays; this component owns the <audio> element and makes it sound.
   ============================================================================= */

"use client";

import { useEffect, useRef, useState } from "react";
import PlayerIcon from "@/components/PlayerIcon";

// 83.4 seconds -> "1:23"
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const restSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(restSeconds).padStart(2, "0")}`;
}

export default function Player({ track, isPlaying, onPlayingChange, onPrevious, onNext, hasNext }) {
  const audioRef = useRef(null);

  // Both in seconds
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  // Make the <audio> follow the state: runs when the song or isPlaying changes
  useEffect(() => {
    const audio = audioRef.current;

    if (!isPlaying) {
      audio.pause();
      return;
    }

    audio.play().catch((error) => {
      // AbortError only means that another song was chosen while this one was
      // loading. Anything else (file missing, no internet) is a real problem
      if (error.name !== "AbortError") onPlayingChange(false);
    });
  }, [track.mp3, isPlaying, onPlayingChange]);

  // Move the song to the point chosen on the slider
  function handleSeek(event) {
    const newTime = Number(event.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  }

  // After the first 3 seconds, "previous" goes back to the start of the song
  // (like most players). Before that, it changes to the previous song
  function handlePrevious() {
    const didChangeSong = audioRef.current.currentTime < 3 && onPrevious();
    if (!didChangeSong) audioRef.current.currentTime = 0;
  }

  return (
    <section className="player" aria-label="Music player">
      {/* onPlay / onPause also catch the keyboard media keys and headphones */}
      <audio
        ref={audioRef}
        src={track.mp3}
        onPlay={() => onPlayingChange(true)}
        onPause={() => onPlayingChange(false)}
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadStart={() => setCurrentTime(0)}
        onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
        onEnded={onNext}
      />

      <div className="player__controls">
        <button type="button" className="player__button" onClick={handlePrevious} aria-label="Previous">
          <PlayerIcon name="previous" />
        </button>
        <button
          type="button"
          className="player__button player__button--main"
          onClick={() => onPlayingChange(!isPlaying)}
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          <PlayerIcon name={isPlaying ? "pause" : "play"} />
        </button>
        <button type="button" className="player__button" onClick={onNext} disabled={!hasNext} aria-label="Next">
          <PlayerIcon name="next" />
        </button>
      </div>

      <div className="player__song">
        <p className="player__title">{track.title}</p>
        <input
          type="range"
          className="player__progress"
          min="0"
          max={duration}
          step="any"
          value={currentTime}
          onChange={handleSeek}
          aria-label="Song progress"
          aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
        />
      </div>

      <p className="player__time">
        {formatTime(currentTime)} / {formatTime(duration)}
      </p>
    </section>
  );
}
