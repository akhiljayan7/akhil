export interface HeritageAudioTrack {
  id: number;
  title: string;
  tradition: string;
  audioUrl: string;
  pageUrl: string;
  license: string;
  attribution: string;
}

/**
 * Real, verified open-licensed & public-domain recordings from Wikimedia Commons
 * featuring traditional Kerala percussion (Thrissur Pandi Melam, Chenda Melam)
 * and South Indian / classical acoustic heritage instruments.
 */
export const KERALA_HERITAGE_TRACKS: HeritageAudioTrack[] = [
  {
    id: 1,
    title: "Pandi Melam (Thrissur Pooram)",
    tradition: "Kerala Traditional Percussion · Chenda, Ilathalam, Kuzhal & Kombu",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Pandi_Melam.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Pandi_Melam.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Manojk (recorded at Thrissur Pooram led by Peruvanam Kuttan Marar)",
  },
  {
    id: 2,
    title: "Chenda Melam (Sinkarimelam)",
    tradition: "Kerala Temple & Festival Percussion",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Chenda_Melam.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Chenda_Melam.ogg",
    license: "CC BY-SA 3.0",
    attribution: "Alexabraham22da",
  },
  {
    id: 3,
    title: "Shri Nilotpala Nayike (Veena)",
    tradition: "South Indian Classical Veena",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/3/39/Shri_Nilotpala_Nayike%2C_rendered_on_the_Veena_by_L_Ramakishnan.ogg",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Shri_Nilotpala_Nayike,_rendered_on_the_Veena_by_L_Ramakishnan.ogg",
    license: "CC0 1.0 Public Domain",
    attribution: "L Ramakrishnan",
  },
  {
    id: 4,
    title: "Bansuri Bamboo Flute (Bhairav)",
    tradition: "Indian Classical Bamboo Flute",
    audioUrl: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Bansuri_sample_E_bass.ogg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Bansuri_sample_E_bass.ogg",
    license: "Public Domain (PD-self)",
    attribution: "Prithoo",
  },
  {
    id: 5,
    title: "Ninnukori — Mohanam Varnam",
    tradition: "Carnatic Vocal & Tanpura Drone",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/5/5d/Ninnukori-Mohanam-ramakrishnamurthy.wav",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Ninnukori-Mohanam-ramakrishnamurthy.wav",
    license: "CC BY 3.0",
    attribution: "Ramakrishnamurthy (CompMusic / Freesound dataset)",
  },
  {
    id: 6,
    title: "Evvare Ramayya — Carnatic Ensemble",
    tradition: "Carnatic Vocal, Violin & Mridangam",
    audioUrl:
      "https://upload.wikimedia.org/wikipedia/commons/8/82/Evvare_Ramayya_Nee_Sari-Gangeyabhushani-Adi-Tyagaraja~Ramakrishnan_Murthy-R_K_Shriramkumar-K_Arun_Prakash.wav",
    pageUrl:
      "https://commons.wikimedia.org/wiki/File:Evvare_Ramayya_Nee_Sari-Gangeyabhushani-Adi-Tyagaraja~Ramakrishnan_Murthy-R_K_Shriramkumar-K_Arun_Prakash.wav",
    license: "CC BY-SA 4.0",
    attribution: "Ramakrishnan Murthy, R K Shriramkumar & K Arun Prakash",
  },
];

export function getNextHeritageTrackIndex(
  currentIndex: number,
  total: number = KERALA_HERITAGE_TRACKS.length
): number {
  if (total <= 0) return 0;
  return (currentIndex + 1) % total;
}

/**
 * Tactile vinyl crack / needle-lift sound effect played cleanly via Web Audio
 * when the visitor presses the spinning music disk to crack & turn off.
 */
export function playVinylCrackSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = new AudioCtor();
    const now = ctx.currentTime;

    // Short filtered noise burst resembling needle lift & vinyl snap
    const sampleCount = Math.floor(ctx.sampleRate * 0.14);
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      const env = Math.pow(1 - i / sampleCount, 2.2);
      const spike = i % 17 === 0 ? 1 : 0.35;
      channel[i] = (Math.random() * 2 - 1) * env * spike;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1650, now);
    filter.Q.setValueAtTime(1.4, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + 0.15);

    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 250);
  } catch {
    // Ignore when Web Audio is restricted
  }
}

/** Subtle needle-drop click when pressing a turned-off disk to spin back up. */
export function playVinylDropSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;

    const ctx = new AudioCtor();
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(210, now);
    osc.frequency.exponentialRampToValueAtTime(75, now + 0.055);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.065);

    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 150);
  } catch {
    // Ignore when Web Audio is restricted
  }
}
