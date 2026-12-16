"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Music, Pause, Play, SkipForward, Volume2, VolumeX } from "lucide-react";
import {
  getNextHeritageTrackIndex,
  KERALA_HERITAGE_TRACKS,
  triggerHeritageStep,
} from "@/lib/audio/kerala-heritage-tracks";

const MUTE_PREF_KEY = "akhiltj:heritage_audio_muted:v1";

export function HeritageAudioPlayer() {
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const droneRef = useRef<OscillatorNode | null>(null);
  const stepRef = useRef(0);
  const userOptedOutRef = useRef(false);

  const currentTrack = KERALA_HERITAGE_TRACKS[trackIndex] ?? KERALA_HERITAGE_TRACKS[0]!;

  const stopAudioEngine = useCallback(() => {
    try {
      droneRef.current?.stop();
    } catch {
      // Ignore already stopped oscillator
    }
    droneRef.current = null;
    if (ctxRef.current && ctxRef.current.state === "running") {
      void ctxRef.current.suspend();
    }
  }, []);

  const ensureAndStartEngine = useCallback(
    async (trackIdx: number) => {
      if (typeof window === "undefined") return false;
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return false;

      if (!ctxRef.current) {
        const ctx = new AudioCtor();
        const master = ctx.createGain();
        master.gain.value = 0.28;
        master.connect(ctx.destination);
        ctxRef.current = ctx;
        masterRef.current = master;
      }

      const ctx = ctxRef.current;
      const master = masterRef.current;
      if (!ctx || !master) return false;

      if (ctx.state === "suspended") {
        await ctx.resume();
      }

      // Refresh warm ambient tanpura drone frequency to match active track
      try {
        droneRef.current?.stop();
      } catch {
        // Ignore
      }
      const track = KERALA_HERITAGE_TRACKS[trackIdx] ?? KERALA_HERITAGE_TRACKS[0]!;
      const drone = ctx.createOscillator();
      const droneGain = ctx.createGain();
      drone.type = "sine";
      drone.frequency.setValueAtTime(track.baseHz, ctx.currentTime);
      droneGain.gain.setValueAtTime(0.032, ctx.currentTime);
      drone.connect(droneGain);
      droneGain.connect(master);
      drone.start();
      droneRef.current = drone;

      return true;
    },
    []
  );

  // Sync mute state cleanly
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(MUTE_PREF_KEY);
      if (saved === "true") {
        userOptedOutRef.current = true;
        setIsMuted(true);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  // Auto-sync audio when user interacts (browsers block unmuted audio before first gesture)
  useEffect(() => {
    const unlockAutoPlay = async () => {
      if (userOptedOutRef.current || isPlaying) return;
      try {
        const started = await ensureAndStartEngine(trackIndex);
        if (started) {
          setIsPlaying(true);
        }
      } catch {
        // Browser policy blocked early play; user can toggle manually anytime
      }
    };

    const onFirstGesture = () => {
      void unlockAutoPlay();
    };

    window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
    window.addEventListener("keydown", onFirstGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
      window.removeEventListener("keydown", onFirstGesture);
    };
  }, [ensureAndStartEngine, isPlaying, trackIndex]);

  // Step sequencer + automatic 6-track synced rotation
  useEffect(() => {
    if (!isPlaying || isMuted) {
      stopAudioEngine();
      return;
    }

    let cancelled = false;
    void ensureAndStartEngine(trackIndex);

    const stepIntervalMs = Math.round((60_000 / currentTrack.tempoBpm) / 2);
    const beatTimer = window.setInterval(() => {
      if (cancelled || !ctxRef.current || !masterRef.current) return;
      if (ctxRef.current.state !== "running") return;
      triggerHeritageStep(ctxRef.current, masterRef.current, currentTrack, stepRef.current);
      stepRef.current += 1;
    }, stepIntervalMs);

    const secTimer = window.setInterval(() => {
      if (cancelled) return;
      setElapsedSec((prev) => {
        if (prev + 1 >= currentTrack.durationSec) {
          setTrackIndex((idx) => getNextHeritageTrackIndex(idx));
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      cancelled = true;
      window.clearInterval(beatTimer);
      window.clearInterval(secTimer);
    };
  }, [currentTrack, ensureAndStartEngine, isMuted, isPlaying, stopAudioEngine, trackIndex]);

  // Cleanup AudioContext on unmount
  useEffect(() => {
    return () => {
      stopAudioEngine();
      if (ctxRef.current && ctxRef.current.state !== "closed") {
        void ctxRef.current.close();
      }
    };
  }, [stopAudioEngine]);

  const handleTogglePlay = async () => {
    if (isPlaying) {
      userOptedOutRef.current = true;
      setIsPlaying(false);
      stopAudioEngine();
      return;
    }
    userOptedOutRef.current = false;
    setIsMuted(false);
    try {
      window.localStorage.setItem(MUTE_PREF_KEY, "false");
    } catch {
      // Ignore
    }
    await ensureAndStartEngine(trackIndex);
    setIsPlaying(true);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    userOptedOutRef.current = nextMuted;
    if (masterRef.current) {
      masterRef.current.gain.value = nextMuted ? 0 : 0.28;
    }
    try {
      window.localStorage.setItem(MUTE_PREF_KEY, String(nextMuted));
    } catch {
      // Ignore
    }
  };

  const handleSelectTrack = async (idx: number) => {
    setTrackIndex(idx);
    setElapsedSec(0);
    stepRef.current = 0;
    userOptedOutRef.current = false;
    setIsMuted(false);
    await ensureAndStartEngine(idx);
    setIsPlaying(true);
  };

  return (
    <div className="no-print fixed bottom-5 left-5 z-40">
      {panelOpen ? (
        <div className="frosted-pill mb-2 w-72 rounded-[14px] p-3.5 shadow-sm">
          <div className="flex items-center justify-between border-b border-black/[0.06] pb-2">
            <div>
              <p className="text-xs font-semibold text-black">Kerala Heritage Soundscape</p>
              <p className="text-[11px] text-[#6e6e6e]">
                6-track auto-synced motifs · {elapsedSec}s / {currentTrack.durationSec}s
              </p>
            </div>
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? "Unmute soundscape" : "Mute soundscape"}
              className="rounded-[8px] p-1.5 text-black/70 hover:bg-black/[0.05] hover:text-black"
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>

          <ul className="mt-2 space-y-1">
            {KERALA_HERITAGE_TRACKS.map((track, idx) => {
              const active = idx === trackIndex;
              return (
                <li key={track.id}>
                  <button
                    type="button"
                    onClick={() => void handleSelectTrack(idx)}
                    className={`flex w-full items-center justify-between rounded-[8px] px-2.5 py-1.5 text-left text-xs transition ${
                      active
                        ? "bg-black text-white"
                        : "text-black/70 hover:bg-black/[0.05] hover:text-black"
                    }`}
                  >
                    <span className="truncate font-medium">
                      0{track.id} · {track.title}
                    </span>
                    {active && isPlaying && !isMuted ? (
                      <span className="ml-2 shrink-0 text-[10px]">Playing</span>
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}

      <div className="frosted-pill inline-flex items-center gap-1.5 rounded-[14px] px-2.5 py-2 text-[12px] font-medium text-black">
        <button
          type="button"
          onClick={() => void handleTogglePlay()}
          aria-label={isPlaying && !isMuted ? "Pause Kerala heritage music" : "Play Kerala heritage music"}
          className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white transition hover:bg-black/80"
        >
          {isPlaying && !isMuted ? (
            <Pause size={11} aria-hidden="true" />
          ) : (
            <Play size={11} aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          className="inline-flex items-center gap-1.5 px-1 text-left text-xs tracking-[-0.02em] text-black hover:text-black/70"
        >
          <Music size={12} aria-hidden="true" />
          <span className="sm:hidden">0{currentTrack.id}/06</span>
          <span className="hidden max-w-[165px] truncate sm:inline">
            0{currentTrack.id}/06 · {currentTrack.title}
          </span>
        </button>

        <button
          type="button"
          onClick={() => void handleSelectTrack(getNextHeritageTrackIndex(trackIndex))}
          aria-label="Next Kerala track"
          className="rounded-[8px] p-1 text-black/60 hover:bg-black/[0.06] hover:text-black"
        >
          <SkipForward size={13} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
