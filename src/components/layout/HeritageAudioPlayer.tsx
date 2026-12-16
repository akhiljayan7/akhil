"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getNextHeritageTrackIndex,
  KERALA_HERITAGE_TRACKS,
  playVinylCrackSound,
  playVinylDropSound,
} from "@/lib/audio/kerala-heritage-tracks";

const DISK_OFF_PREF_KEY = "akhiltj:music_disk_off:v1";

export function HeritageAudioPlayer() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCracked, setIsCracked] = useState(false);
  const [isCrackingAnim, setIsCrackingAnim] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const userTurnedOffRef = useRef(false);

  const currentTrack = KERALA_HERITAGE_TRACKS[trackIndex] ?? KERALA_HERITAGE_TRACKS[0]!;

  // Sync user's prior on/off state from localStorage cleanly
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DISK_OFF_PREF_KEY);
      if (saved === "true") {
        userTurnedOffRef.current = true;
        setIsCracked(true);
      }
    } catch {
      // Ignore storage failures
    }
  }, []);

  const attemptStartPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio || userTurnedOffRef.current) return false;
    try {
      audio.volume = 0.28;
      await audio.play();
      setIsPlaying(true);
      setIsCracked(false);
      return true;
    } catch {
      return false;
    }
  }, []);

  // Automatically sync/begin playback once allowed (respects browser autoplay policy without console errors)
  useEffect(() => {
    let active = true;

    const tryAuto = async () => {
      if (!active || userTurnedOffRef.current) return;
      const ok = await attemptStartPlayback();
      if (ok) return;

      const onFirstGesture = () => {
        if (!active || userTurnedOffRef.current) return;
        void attemptStartPlayback();
      };
      window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
      window.addEventListener("keydown", onFirstGesture, { once: true, passive: true });
    };

    void tryAuto();
    return () => {
      active = false;
    };
  }, [attemptStartPlayback]);

  // Keep `<audio>` source synchronized with current track when playing
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying && !isCracked) {
      audio.volume = 0.28;
      void audio.play().catch(() => {
        // Ignore browser block if triggered unexpectedly
      });
    }
  }, [isCracked, isPlaying, trackIndex]);

  const handleToggleDisk = async () => {
    const audio = audioRef.current;

    // Turning OFF: play vinyl crack sound, stop music, show cracked stopped disk
    if (isPlaying) {
      userTurnedOffRef.current = true;
      playVinylCrackSound();
      if (audio) {
        audio.pause();
      }
      setIsPlaying(false);
      setIsCracked(true);
      setIsCrackingAnim(true);
      window.setTimeout(() => setIsCrackingAnim(false), 320);
      try {
        window.localStorage.setItem(DISK_OFF_PREF_KEY, "true");
      } catch {
        // Ignore
      }
      return;
    }

    // Turning ON: subtle needle drop sound, heal crack, start spinning & playing
    userTurnedOffRef.current = false;
    playVinylDropSound();
    setIsCracked(false);
    try {
      window.localStorage.setItem(DISK_OFF_PREF_KEY, "false");
    } catch {
      // Ignore
    }

    if (audio) {
      try {
        audio.volume = 0.28;
        await audio.play();
        setIsPlaying(true);
      } catch {
        // Skip forward cleanly if current codec unsupported
        setTrackIndex((idx) => getNextHeritageTrackIndex(idx));
        setIsPlaying(true);
      }
    }
  };

  return (
    <div className="no-print fixed bottom-5 left-5 z-40">
      <audio
        ref={audioRef}
        src={currentTrack.audioUrl}
        preload="none"
        onEnded={() => setTrackIndex((idx) => getNextHeritageTrackIndex(idx))}
        onError={() => {
          if (isPlaying) {
            setTrackIndex((idx) => getNextHeritageTrackIndex(idx));
          }
        }}
      />

      <button
        type="button"
        onClick={() => void handleToggleDisk()}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? `Music playing (${currentTrack.title}). Click disk to crack and stop music.`
            : "Music off. Click disk to play Kerala & Indian heritage music."
        }
        title={
          isPlaying
            ? `Playing: ${currentTrack.title} — Click to crack & stop`
            : "Click disk to play Kerala heritage music"
        }
        className={`group relative flex h-12 w-12 items-center justify-center rounded-full shadow-md transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
          isCrackingAnim ? "vinyl-crack-shake" : "hover:scale-105 active:scale-95"
        }`}
      >
        {/* Circular Vinyl Disk SVG (Spins while playing, cracks cleanly when turned off) */}
        <svg
          viewBox="0 0 64 64"
          className={`h-12 w-12 ${isPlaying ? "vinyl-spinning" : ""} ${
            isCracked ? "opacity-85" : "opacity-100"
          }`}
          aria-hidden="true"
        >
          {/* Outer vinyl disc */}
          <circle cx="32" cy="32" r="30" fill="#121212" stroke="#2c2c2c" strokeWidth="1.5" />
          {/* Grooves */}
          <circle cx="32" cy="32" r="24" fill="none" stroke="#262626" strokeWidth="1" />
          <circle cx="32" cy="32" r="19" fill="none" stroke="#2e2e2e" strokeWidth="1" />
          <circle cx="32" cy="32" r="14" fill="none" stroke="#262626" strokeWidth="0.9" />
          {/* Light metallic sheen arc to make rotation unmistakable */}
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
          {/* Center record label & spindle hole */}
          <circle cx="32" cy="32" r="9.5" fill="#f5f5f5" />
          <circle cx="32" cy="32" r="2.6" fill="#121212" />
        </svg>

        {/* Crisp Jagged Crack Line Overlay When Stopped/Cracked */}
        {isCracked ? (
          <svg
            viewBox="0 0 64 64"
            className="pointer-events-none absolute inset-0 h-12 w-12"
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
      </button>
    </div>
  );
}
