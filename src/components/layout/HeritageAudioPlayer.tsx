"use client";

import { useState } from "react";
import { useAtmosphere } from "@/components/layout/AtmosphericEffects";

export function HeritageAudioPlayer() {
  const { soundPlaying, activeSoundTitle, toggleSound } = useAtmosphere();
  const [isCrackingAnim, setIsCrackingAnim] = useState(false);

  const handlePress = () => {
    if (soundPlaying) {
      setIsCrackingAnim(true);
      window.setTimeout(() => setIsCrackingAnim(false), 320);
    }
    toggleSound();
  };

  const isCracked = !soundPlaying;

  return (
    <div className="no-print fixed bottom-5 left-5 z-40 hidden md:block">
      <button
        type="button"
        onClick={handlePress}
        aria-pressed={soundPlaying}
        aria-label={
          soundPlaying
            ? `Sound playing (${activeSoundTitle}). Press to mute.`
            : "Sound muted. Press to play."
        }
        title={soundPlaying ? `Playing: ${activeSoundTitle}` : "Sound muted"}
        className={`frosted-pill group relative inline-flex h-12 items-center gap-2 rounded-full pr-3.5 pl-1 shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
          isCrackingAnim ? "vinyl-crack-shake" : "hover:scale-[1.02] active:scale-95"
        }`}
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 64 64"
            className={`h-10 w-10 ${soundPlaying ? "vinyl-spinning" : ""} ${
              isCracked ? "opacity-85" : "opacity-100"
            }`}
            aria-hidden="true"
          >
            <circle cx="32" cy="32" r="30" fill="#121212" stroke="#2c2c2c" strokeWidth="1.5" />
            <circle cx="32" cy="32" r="24" fill="none" stroke="#262626" strokeWidth="1" />
            <circle cx="32" cy="32" r="19" fill="none" stroke="#2e2e2e" strokeWidth="1" />
            <circle cx="32" cy="32" r="14" fill="none" stroke="#262626" strokeWidth="0.9" />
            <path
              d="M 16 14 A 24 24 0 0 1 48 14"
              fill="none"
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 16 50 A 24 24 0 0 0 48 50"
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="32" cy="32" r="9.5" fill="#f5f5f5" />
            <circle cx="32" cy="32" r="2.6" fill="#121212" />
          </svg>

          {isCracked ? (
            <svg
              viewBox="0 0 64 64"
              className="pointer-events-none absolute inset-0 h-10 w-10"
              aria-hidden="true"
            >
              <path
                d="M 13 11 L 27 25 L 22 33 L 38 41 L 34 48 L 51 54"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M 13 11 L 27 25 L 22 33 L 38 41 L 34 48 L 51 54"
                fill="none"
                stroke="#000000"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : null}
        </span>
        <span className="max-w-[140px] truncate text-xs font-semibold whitespace-nowrap text-black">
          {soundPlaying ? `Sound: on` : "Sound: off"}
        </span>
      </button>
    </div>
  );
}
