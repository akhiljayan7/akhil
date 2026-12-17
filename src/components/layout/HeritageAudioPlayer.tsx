"use client";

import { useEffect, useRef, useState } from "react";
import { playVinylCrackSound, playVinylDropSound } from "@/lib/audio/kerala-heritage-tracks";
import { weatherSoundEngine } from "@/lib/audio/weather-sound-engine";
import { useAtmosphere, WEATHER_OPTIONS } from "@/components/layout/AtmosphericEffects";
import { notifyFeedback } from "@/lib/feedback";

const DISK_OFF_PREF_KEY = "akhiltj:weather_sound_off:v2";

export function HeritageAudioPlayer() {
  const { effect } = useAtmosphere();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCracked, setIsCracked] = useState(true);
  const [isCrackingAnim, setIsCrackingAnim] = useState(false);
  const userEnabledRef = useRef(false);

  const weatherLabel =
    WEATHER_OPTIONS.find((item) => item.id === effect)?.label ?? "Breeze";

  // Sync audio state cleanly with localStorage on mount
  useEffect(() => {
    try {
      const savedOff = window.localStorage.getItem(DISK_OFF_PREF_KEY);
      if (savedOff === "false") {
        userEnabledRef.current = true;
        setIsCracked(false);
      }
    } catch {
      // Ignore storage access errors
    }
    return () => {
      weatherSoundEngine.stop();
    };
  }, []);

  // Dynamically switch weather sound whenever active weather changes while sound is playing
  useEffect(() => {
    if (!isPlaying) {
      weatherSoundEngine.stop();
      return;
    }
    if (effect === "off") {
      weatherSoundEngine.stop();
      return;
    }
    weatherSoundEngine.start(effect);
  }, [effect, isPlaying]);

  // If user previously kept sound enabled, start smoothly on first user interaction
  useEffect(() => {
    if (!userEnabledRef.current || isPlaying) return;
    const onFirstGesture = () => {
      if (!userEnabledRef.current) return;
      if (effect !== "off") {
        weatherSoundEngine.start(effect);
      }
      setIsPlaying(true);
      setIsCracked(false);
    };
    window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
    };
  }, [effect, isPlaying]);

  const handleToggleDisk = () => {
    if (isPlaying) {
      userEnabledRef.current = false;
      playVinylCrackSound();
      weatherSoundEngine.stop();
      setIsPlaying(false);
      setIsCracked(true);
      setIsCrackingAnim(true);
      window.setTimeout(() => setIsCrackingAnim(false), 320);
      notifyFeedback("Weather sound muted.", "info");
      try {
        window.localStorage.setItem(DISK_OFF_PREF_KEY, "true");
      } catch {
        // Ignore
      }
      return;
    }

    userEnabledRef.current = true;
    playVinylDropSound();
    setIsCracked(false);
    setIsPlaying(true);
    weatherSoundEngine.start(effect);
    notifyFeedback(
      effect === "off"
        ? "Weather sound active (select a weather symbol to change ambience)."
        : `Weather sound playing: ${weatherLabel}.`,
      "success"
    );
    try {
      window.localStorage.setItem(DISK_OFF_PREF_KEY, "false");
    } catch {
      // Ignore
    }
  };

  return (
    <div className="no-print fixed bottom-[max(0.875rem,env(safe-area-inset-bottom))] left-4 z-40 sm:bottom-5 sm:left-5">
      <button
        type="button"
        onClick={handleToggleDisk}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? `Weather sound playing (${weatherLabel}). Press to mute.`
            : "Weather sound muted. Press to play weather ambience."
        }
        title={isPlaying ? `Weather sound: ${weatherLabel}` : "Weather sound: muted"}
        className={`frosted-pill group relative inline-flex h-11 items-center gap-2 rounded-full pr-3 pl-1 shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black sm:h-12 sm:pr-3.5 ${
          isCrackingAnim ? "vinyl-crack-shake" : "hover:scale-[1.02] active:scale-95"
        }`}
      >
        <span className="relative flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10">
          <svg
            viewBox="0 0 64 64"
            className={`h-9 w-9 sm:h-10 sm:w-10 ${isPlaying ? "vinyl-spinning" : ""} ${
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
        <span className="text-xs font-semibold whitespace-nowrap text-black">
          <span>Sound</span>
          <span className="hidden sm:inline">{isPlaying ? ": on" : ": off"}</span>
        </span>
      </button>
    </div>
  );
}
