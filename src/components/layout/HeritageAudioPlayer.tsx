"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  getNextHeritageTrackIndex,
  KERALA_HERITAGE_TRACKS,
  playVinylCrackSound,
  playVinylDropSound,
} from "@/lib/audio/kerala-heritage-tracks";
import { notifyFeedback } from "@/lib/feedback";

const DISK_OFF_PREF_KEY = "akhiltj:music_disk_off:v1";

export function HeritageAudioPlayer() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCracked, setIsCracked] = useState(false);
  const [isCrackingAnim, setIsCrackingAnim] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userTurnedOffRef = useRef(false);
  const consecutiveErrorsRef = useRef(0);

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

  // Auto-sync playback on first non-disk page interaction unless user turned disk off
  useEffect(() => {
    let active = true;
    let onFirstGesture: ((e: Event) => void) | null = null;

    const tryAuto = async () => {
      if (!active || userTurnedOffRef.current) return;
      const ok = await attemptStartPlayback();
      if (ok) return;

      onFirstGesture = (e: Event) => {
        if (!active || userTurnedOffRef.current) return;
        // Let clicking the disk button itself be handled cleanly by onClick without double-toggling
        if (e.target instanceof Node && buttonRef.current?.contains(e.target)) {
          return;
        }
        void attemptStartPlayback();
      };

      window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
      window.addEventListener("keydown", onFirstGesture, { once: true, passive: true });
    };

    void tryAuto();
    return () => {
      active = false;
      if (onFirstGesture) {
        window.removeEventListener("pointerdown", onFirstGesture);
        window.removeEventListener("keydown", onFirstGesture);
      }
    };
  }, [attemptStartPlayback]);

  // Reload and sync `<audio>` when advancing tracks while active
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !isPlaying || isCracked) return;
    audio.volume = 0.28;
    audio.load();
    void audio.play().catch(() => {
      // Handled smoothly by onError / user toggle
    });
  }, [isCracked, isPlaying, trackIndex]);

  const handleToggleDisk = async () => {
    const audio = audioRef.current;

    // Turning OFF: play vinyl crack sound, stop audio, freeze spin & show crack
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
      notifyFeedback("Updated: Background audio turned off.", "info");
      try {
        window.localStorage.setItem(DISK_OFF_PREF_KEY, "true");
      } catch {
        // Ignore
      }
      return;
    }

    // Turning ON: subtle needle drop sound, heal crack, spin & play
    userTurnedOffRef.current = false;
    consecutiveErrorsRef.current = 0;
    playVinylDropSound();
    setIsCracked(false);
    notifyFeedback(`Updated: Audio on (${currentTrack.title}).`, "success");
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
        onPlaying={() => {
          consecutiveErrorsRef.current = 0;
        }}
        onEnded={() => setTrackIndex((idx) => getNextHeritageTrackIndex(idx))}
        onError={() => {
          if (!isPlaying) return;
          consecutiveErrorsRef.current += 1;
          if (consecutiveErrorsRef.current >= KERALA_HERITAGE_TRACKS.length) {
            // Stop cleanly if external audio stream is blocked/offline
            setIsPlaying(false);
            return;
          }
          setTrackIndex((idx) => getNextHeritageTrackIndex(idx));
        }}
      />

      <button
        ref={buttonRef}
        type="button"
        onClick={() => void handleToggleDisk()}
        aria-pressed={isPlaying}
        aria-label={
          isPlaying
            ? `Kerala heritage audio: ${currentTrack.title}. Press to pause audio.`
            : "Kerala heritage audio: off. Press to play audio."
        }
        title={
          isPlaying
            ? `Kerala heritage audio: ${currentTrack.title}`
            : "Kerala heritage audio: off"
        }
        className={`frosted-pill group relative inline-flex h-12 items-center gap-2 rounded-full pr-3.5 pl-1 shadow-sm transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black ${
          isCrackingAnim ? "vinyl-crack-shake" : "hover:scale-[1.02] active:scale-95"
        }`}
      >
        <span className="relative flex h-10 w-10 shrink-0 items-center justify-center">
          <svg
            viewBox="0 0 64 64"
            className={`h-10 w-10 ${isPlaying ? "vinyl-spinning" : ""} ${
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
        <span className="text-xs font-semibold text-black whitespace-nowrap">
          {isPlaying ? "Audio: on" : "Audio: off"}
        </span>
      </button>
    </div>
  );
}
