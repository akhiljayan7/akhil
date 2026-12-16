export interface HeritageAudioTrack {
  id: number;
  title: string;
  tradition: string;
  tempoBpm: number;
  durationSec: number;
  baseHz: number;
  scaleRatios: number[];
  rhythmSteps: number[];
}

export const KERALA_HERITAGE_TRACKS: HeritageAudioTrack[] = [
  {
    id: 1,
    title: "Sopana Temple Drone & Bell",
    tradition: "Kerala Sopana Sangeetham ambient motif",
    tempoBpm: 64,
    durationSec: 28,
    baseHz: 146.83, // D3 Sa
    scaleRatios: [1, 1.125, 1.25, 1.5, 1.667, 2],
    rhythmSteps: [1, 0, 0.4, 0, 0.7, 0, 0.35, 0],
  },
  {
    id: 2,
    title: "Idakka Sanctuary Pulse",
    tradition: "Gentle Adi Tala percussion cadence",
    tempoBpm: 76,
    durationSec: 28,
    baseHz: 130.81, // C3
    scaleRatios: [1, 1.125, 1.333, 1.5, 1.875, 2],
    rhythmSteps: [1, 0.25, 0.6, 0.2, 0.85, 0.25, 0.5, 0.3],
  },
  {
    id: 3,
    title: "Panchavadyam Evening Cycle",
    tradition: "Ensemble brass & membrane tala pulse",
    tempoBpm: 72,
    durationSec: 28,
    baseHz: 164.81, // E3
    scaleRatios: [1, 1.2, 1.333, 1.5, 1.778, 2],
    rhythmSteps: [1, 0, 0.7, 0.3, 0.9, 0.4, 0.65, 0.2],
  },
  {
    id: 4,
    title: "Mohanam Heritage Flute",
    tradition: "Pentatonic classical Kerala melody",
    tempoBpm: 68,
    durationSec: 28,
    baseHz: 196.0, // G3
    scaleRatios: [1, 1.125, 1.25, 1.5, 1.667, 2],
    rhythmSteps: [0.85, 0, 0.5, 0, 0.75, 0, 0.45, 0],
  },
  {
    id: 5,
    title: "Courtyard Chenda Cadence",
    tradition: "Six-beat festive rhythmic cycle",
    tempoBpm: 80,
    durationSec: 28,
    baseHz: 138.59, // C#3
    scaleRatios: [1, 1.125, 1.333, 1.5, 1.667, 2],
    rhythmSteps: [1, 0.35, 0.75, 0.85, 0.3, 0.6],
  },
  {
    id: 6,
    title: "Backwater Dusk Chime",
    tradition: "Quiet meditative harmonic interval",
    tempoBpm: 60,
    durationSec: 28,
    baseHz: 146.83,
    scaleRatios: [1, 1.25, 1.5, 2],
    rhythmSteps: [0.9, 0, 0, 0.45, 0.65, 0, 0, 0.35],
  },
];

export function getNextHeritageTrackIndex(
  currentIndex: number,
  total: number = KERALA_HERITAGE_TRACKS.length
): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

export function triggerHeritageStep(
  ctx: AudioContext,
  masterGain: GainNode,
  track: HeritageAudioTrack,
  stepIndex: number
) {
  const now = ctx.currentTime;
  const beatWeight = track.rhythmSteps[stepIndex % track.rhythmSteps.length] ?? 0;
  if (beatWeight <= 0) return;

  // Warm bronze / temple-bell melodic shimmer (pentatonic step)
  const osc = ctx.createOscillator();
  const noteGain = ctx.createGain();
  const ratio = track.scaleRatios[(stepIndex * 2) % track.scaleRatios.length] ?? 1;
  osc.type = "sine";
  osc.frequency.setValueAtTime(track.baseHz * ratio * 2, now);

  noteGain.gain.setValueAtTime(0.0001, now);
  noteGain.gain.exponentialRampToValueAtTime(0.06 * beatWeight, now + 0.03);
  noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.15);

  osc.connect(noteGain);
  noteGain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 1.2);

  // Soft percussive Chenda/Idakka thump on primary accents
  if (beatWeight >= 0.7) {
    const drumOsc = ctx.createOscillator();
    const drumGain = ctx.createGain();
    drumOsc.type = "triangle";
    drumOsc.frequency.setValueAtTime(track.baseHz * 0.78, now);
    drumOsc.frequency.exponentialRampToValueAtTime(track.baseHz * 0.42, now + 0.14);

    drumGain.gain.setValueAtTime(0.001, now);
    drumGain.gain.exponentialRampToValueAtTime(0.095 * beatWeight, now + 0.015);
    drumGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    drumOsc.connect(drumGain);
    drumGain.connect(masterGain);
    drumOsc.start(now);
    drumOsc.stop(now + 0.26);
  }
}
