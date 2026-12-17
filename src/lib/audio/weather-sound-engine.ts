"use client";

export type WeatherAudioMode =
  | "rain"
  | "snow"
  | "petals"
  | "fireflies"
  | "mist"
  | "stars"
  | "breeze"
  | "off";

export type SoundPresetCategory =
  | "Weather & Nature"
  | "Kerala & Indian Ragas"
  | "Temple & Museum Bells"
  | "Ambient Textures"
  | "Focus Soundscapes";

type SynthFamily =
  | "rain"
  | "drizzle"
  | "mist"
  | "breeze"
  | "petals"
  | "fireflies"
  | "snow"
  | "stars"
  | "raga"
  | "bells"
  | "drone";

export interface HeritageSoundPreset {
  id: number;
  title: string;
  category: SoundPresetCategory;
  synthFamily: SynthFamily;
  baseHz: number;
  filterHz: number;
  scale: number[];
  tempoMs: number;
  noiseGain: number;
}

const PENTA_MAJOR = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2];
const PENTA_MINOR = [1, 6 / 5, 4 / 3, 3 / 2, 9 / 5, 2];
const BHAIRAV = [1, 16 / 15, 5 / 4, 4 / 3, 3 / 2, 8 / 5, 15 / 8, 2];
const MOHANAM = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3, 2];
const KALYANI = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 27 / 16, 15 / 8, 2];
const SHIVARANJANI = [1, 9 / 8, 6 / 5, 3 / 2, 5 / 3, 2];
const HAMSADHWANI = [1, 9 / 8, 5 / 4, 3 / 2, 15 / 8, 2];
const YAMAN = [1, 9 / 8, 5 / 4, 64 / 45, 3 / 2, 5 / 3, 15 / 8, 2];

/**
 * 50 curated Web Audio procedural music melodies, Kerala/Indian raga motifs,
 * temple & museum bells, focus drones, and atmospheric weather sound effects.
 */
export const HERITAGE_SOUND_PRESETS: readonly HeritageSoundPreset[] = [
  // 1-12: Weather & Nature
  { id: 1, title: "Kerala Monsoon Rain", category: "Weather & Nature", synthFamily: "rain", baseHz: 220, filterHz: 1100, scale: PENTA_MAJOR, tempoMs: 280, noiseGain: 0.55 },
  { id: 2, title: "Heavy Attic Downpour", category: "Weather & Nature", synthFamily: "rain", baseHz: 180, filterHz: 850, scale: PENTA_MINOR, tempoMs: 190, noiseGain: 0.65 },
  { id: 3, title: "Courtyard Tin-Roof Drizzle", category: "Weather & Nature", synthFamily: "drizzle", baseHz: 320, filterHz: 1650, scale: PENTA_MAJOR, tempoMs: 360, noiseGain: 0.42 },
  { id: 4, title: "Vazhachal Waterfall Cascade", category: "Weather & Nature", synthFamily: "rain", baseHz: 160, filterHz: 680, scale: MOHANAM, tempoMs: 240, noiseGain: 0.7 },
  { id: 5, title: "Misty Shola Forest Dawn", category: "Weather & Nature", synthFamily: "mist", baseHz: 196, filterHz: 380, scale: PENTA_MINOR, tempoMs: 2200, noiseGain: 0.65 },
  { id: 6, title: "Western Ghats Breeze", category: "Weather & Nature", synthFamily: "breeze", baseHz: 240, filterHz: 440, scale: PENTA_MAJOR, tempoMs: 2000, noiseGain: 0.6 },
  { id: 7, title: "Twilight Firefly Pond", category: "Weather & Nature", synthFamily: "fireflies", baseHz: 293.66, filterHz: 420, scale: PENTA_MINOR, tempoMs: 1500, noiseGain: 0.28 },
  { id: 8, title: "Night Starlight Wind", category: "Weather & Nature", synthFamily: "stars", baseHz: 261.63, filterHz: 320, scale: PENTA_MAJOR, tempoMs: 2200, noiseGain: 0.3 },
  { id: 9, title: "Quiet Winter Snowfall", category: "Weather & Nature", synthFamily: "snow", baseHz: 261.63, filterHz: 260, scale: PENTA_MAJOR, tempoMs: 2600, noiseGain: 0.42 },
  { id: 10, title: "Palm Leaf Rustle", category: "Weather & Nature", synthFamily: "petals", baseHz: 310, filterHz: 1450, scale: MOHANAM, tempoMs: 1900, noiseGain: 0.38 },
  { id: 11, title: "Arabian Sea Surf Dusk", category: "Weather & Nature", synthFamily: "mist", baseHz: 150, filterHz: 340, scale: PENTA_MINOR, tempoMs: 3200, noiseGain: 0.68 },
  { id: 12, title: "Monsoon Brook Pebbles", category: "Weather & Nature", synthFamily: "drizzle", baseHz: 440, filterHz: 1300, scale: HAMSADHWANI, tempoMs: 320, noiseGain: 0.4 },

  // 13-26: Kerala & Indian Ragas
  { id: 13, title: "Raga Bhairav Sunrise", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 261.63, filterHz: 600, scale: BHAIRAV, tempoMs: 1250, noiseGain: 0.14 },
  { id: 14, title: "Raga Mohanam Golden Pluck", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 293.66, filterHz: 750, scale: MOHANAM, tempoMs: 1100, noiseGain: 0.12 },
  { id: 15, title: "Raga Kalyani Evening Lamp", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 246.94, filterHz: 700, scale: KALYANI, tempoMs: 1350, noiseGain: 0.14 },
  { id: 16, title: "Raga Hamsadhwani Courtyard", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 261.63, filterHz: 820, scale: HAMSADHWANI, tempoMs: 980, noiseGain: 0.12 },
  { id: 17, title: "Raga Yaman Twilight Strings", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 220, filterHz: 640, scale: YAMAN, tempoMs: 1400, noiseGain: 0.14 },
  { id: 18, title: "Raga Shivaranjani Mist", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 233.08, filterHz: 580, scale: SHIVARANJANI, tempoMs: 1550, noiseGain: 0.16 },
  { id: 19, title: "Thrissur Tanpura Drone (C)", category: "Kerala & Indian Ragas", synthFamily: "drone", baseHz: 130.81, filterHz: 420, scale: MOHANAM, tempoMs: 3000, noiseGain: 0.12 },
  { id: 20, title: "Deep Veena Resonance (D)", category: "Kerala & Indian Ragas", synthFamily: "drone", baseHz: 146.83, filterHz: 460, scale: KALYANI, tempoMs: 2800, noiseGain: 0.1 },
  { id: 21, title: "Bamboo Bansuri Echoes", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 329.63, filterHz: 720, scale: MOHANAM, tempoMs: 1650, noiseGain: 0.16 },
  { id: 22, title: "Carnatic Bilahari Morning", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 293.66, filterHz: 880, scale: PENTA_MAJOR, tempoMs: 1050, noiseGain: 0.12 },
  { id: 23, title: "Kambhoji Rain Reflection", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 220, filterHz: 650, scale: PENTA_MAJOR, tempoMs: 1450, noiseGain: 0.22 },
  { id: 24, title: "Darbari Midnight Calm", category: "Kerala & Indian Ragas", synthFamily: "drone", baseHz: 110, filterHz: 360, scale: PENTA_MINOR, tempoMs: 3400, noiseGain: 0.14 },
  { id: 25, title: "Madhyamavati Noon Chime", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 277.18, filterHz: 760, scale: SHIVARANJANI, tempoMs: 1300, noiseGain: 0.1 },
  { id: 26, title: "Charukesi Garden Pluck", category: "Kerala & Indian Ragas", synthFamily: "raga", baseHz: 261.63, filterHz: 680, scale: BHAIRAV, tempoMs: 1400, noiseGain: 0.14 },

  // 27-36: Temple & Museum Bells
  { id: 27, title: "Sanctuary Brass Bell", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 392, filterHz: 900, scale: PENTA_MAJOR, tempoMs: 2200, noiseGain: 0.08 },
  { id: 28, title: "Deep Bronze Singing Bowl", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 196, filterHz: 520, scale: MOHANAM, tempoMs: 3100, noiseGain: 0.08 },
  { id: 29, title: "Nalukettu Temple Chime", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 440, filterHz: 960, scale: HAMSADHWANI, tempoMs: 1900, noiseGain: 0.1 },
  { id: 30, title: "Tibetan Archive Bowl", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 220, filterHz: 560, scale: PENTA_MINOR, tempoMs: 2900, noiseGain: 0.08 },
  { id: 31, title: "Glass Courtyard Wind Chimes", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 587.33, filterHz: 1200, scale: PENTA_MAJOR, tempoMs: 1450, noiseGain: 0.14 },
  { id: 32, title: "Heritage Cloister Echo", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 329.63, filterHz: 740, scale: SHIVARANJANI, tempoMs: 2500, noiseGain: 0.1 },
  { id: 33, title: "Morning Lamp Harmonic", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 523.25, filterHz: 980, scale: MOHANAM, tempoMs: 2050, noiseGain: 0.08 },
  { id: 34, title: "Celestial Dome Bells", category: "Temple & Museum Bells", synthFamily: "stars", baseHz: 392, filterHz: 620, scale: KALYANI, tempoMs: 1850, noiseGain: 0.14 },
  { id: 35, title: "Copper Vessel Tap", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 493.88, filterHz: 920, scale: YAMAN, tempoMs: 1700, noiseGain: 0.08 },
  { id: 36, title: "Meditation Gong Decay", category: "Temple & Museum Bells", synthFamily: "bells", baseHz: 146.83, filterHz: 440, scale: PENTA_MINOR, tempoMs: 3600, noiseGain: 0.1 },

  // 37-44: Ambient Textures
  { id: 37, title: "Warm Vinyl Lounge Crack", category: "Ambient Textures", synthFamily: "drizzle", baseHz: 260, filterHz: 1400, scale: PENTA_MAJOR, tempoMs: 420, noiseGain: 0.28 },
  { id: 38, title: "Museum Archive Analog Hum", category: "Ambient Textures", synthFamily: "drone", baseHz: 123.47, filterHz: 300, scale: PENTA_MAJOR, tempoMs: 3800, noiseGain: 0.22 },
  { id: 39, title: "Dusk Cricket Meadow", category: "Ambient Textures", synthFamily: "fireflies", baseHz: 320, filterHz: 480, scale: PENTA_MINOR, tempoMs: 1250, noiseGain: 0.24 },
  { id: 40, title: "Bamboo Grove Swish", category: "Ambient Textures", synthFamily: "petals", baseHz: 280, filterHz: 1250, scale: MOHANAM, tempoMs: 1700, noiseGain: 0.36 },
  { id: 41, title: "Timber Veranda Air", category: "Ambient Textures", synthFamily: "breeze", baseHz: 210, filterHz: 390, scale: PENTA_MAJOR, tempoMs: 2200, noiseGain: 0.45 },
  { id: 42, title: "Starlit Observatory", category: "Ambient Textures", synthFamily: "stars", baseHz: 349.23, filterHz: 360, scale: HAMSADHWANI, tempoMs: 2100, noiseGain: 0.2 },
  { id: 43, title: "Quiet Reading Room Air", category: "Ambient Textures", synthFamily: "snow", baseHz: 200, filterHz: 230, scale: PENTA_MAJOR, tempoMs: 3000, noiseGain: 0.3 },
  { id: 44, title: "Velvet Monsoon Fog", category: "Ambient Textures", synthFamily: "mist", baseHz: 174.61, filterHz: 330, scale: SHIVARANJANI, tempoMs: 2600, noiseGain: 0.56 },

  // 45-50: Focus Soundscapes
  { id: 45, title: "Curatorial Study Flow", category: "Focus Soundscapes", synthFamily: "raga", baseHz: 261.63, filterHz: 620, scale: MOHANAM, tempoMs: 1600, noiseGain: 0.16 },
  { id: 46, title: "Manuscript Folio Calm", category: "Focus Soundscapes", synthFamily: "drone", baseHz: 164.81, filterHz: 400, scale: PENTA_MAJOR, tempoMs: 2900, noiseGain: 0.18 },
  { id: 47, title: "Excavation Tent Rain", category: "Focus Soundscapes", synthFamily: "rain", baseHz: 240, filterHz: 940, scale: PENTA_MINOR, tempoMs: 310, noiseGain: 0.5 },
  { id: 48, title: "Gallery Walk Harmonic", category: "Focus Soundscapes", synthFamily: "stars", baseHz: 293.66, filterHz: 420, scale: KALYANI, tempoMs: 1950, noiseGain: 0.18 },
  { id: 49, title: "Late Night Thesis Pad", category: "Focus Soundscapes", synthFamily: "drone", baseHz: 138.59, filterHz: 350, scale: SHIVARANJANI, tempoMs: 3300, noiseGain: 0.16 },
  { id: 50, title: "Kerala Twilight Finale", category: "Focus Soundscapes", synthFamily: "raga", baseHz: 246.94, filterHz: 700, scale: HAMSADHWANI, tempoMs: 1350, noiseGain: 0.2 },
];

export function getWeatherDefaultPresetId(mode: WeatherAudioMode): number {
  switch (mode) {
    case "rain":
      return 1;
    case "snow":
      return 9;
    case "petals":
      return 10;
    case "fireflies":
      return 7;
    case "mist":
      return 5;
    case "stars":
      return 8;
    case "breeze":
    case "off":
      return 6;
  }
}

class ProceduralWeatherAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeIntervals: number[] = [];
  private currentKey = "";
  private isRunning = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const Ctor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    if (!this.ctx) {
      this.ctx = new Ctor();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createPinkNoiseBuffer(ctx: AudioContext, seconds = 3): AudioBuffer {
    const length = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0,
      b1 = 0,
      b2 = 0,
      b3 = 0,
      b4 = 0,
      b5 = 0,
      b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
    return buffer;
  }

  private teardownGraph() {
    for (const id of this.activeIntervals) {
      window.clearInterval(id);
    }
    this.activeIntervals = [];

    for (const node of this.activeNodes) {
      try {
        if ("stop" in node && typeof (node as AudioScheduledSourceNode).stop === "function") {
          (node as AudioScheduledSourceNode).stop();
        }
        node.disconnect();
      } catch {
        // Ignore already stopped nodes
      }
    }
    this.activeNodes = [];
  }

  private triggerPluckNote(freq: number, durationSec: number, wave: OscillatorType, level: number) {
    if (!this.ctx || !this.isRunning || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const noteGain = this.ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);
    harmonic.type = "sine";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmGain = this.ctx.createGain();
    harmGain.gain.setValueAtTime(0.22, now);

    noteGain.gain.setValueAtTime(0.0005, now);
    noteGain.gain.linearRampToValueAtTime(level, now + 0.045);
    noteGain.gain.exponentialRampToValueAtTime(0.0005, now + durationSec);

    osc.connect(noteGain);
    harmonic.connect(harmGain).connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + durationSec + 0.08);
    harmonic.stop(now + durationSec + 0.08);
  }

  public start(mode: WeatherAudioMode, presetId?: number | null) {
    const resolvedId = presetId ?? getWeatherDefaultPresetId(mode);
    const preset =
      HERITAGE_SOUND_PRESETS.find((p) => p.id === resolvedId) ?? HERITAGE_SOUND_PRESETS[0]!;
    const key = `${preset.id}:${mode}`;
    if (this.isRunning && this.currentKey === key) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.teardownGraph();
    this.isRunning = true;
    this.currentKey = key;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.32, ctx.currentTime + 0.5);
    master.connect(ctx.destination);
    this.masterGain = master;
    this.activeNodes.push(master);

    const noiseBuffer = this.createPinkNoiseBuffer(ctx, 4);
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const mainFilter = ctx.createBiquadFilter();
    const bedGain = ctx.createGain();
    bedGain.gain.value = preset.noiseGain;

    const family = preset.synthFamily;

    if (family === "rain" || family === "drizzle") {
      mainFilter.type = "bandpass";
      mainFilter.frequency.value = preset.filterHz;
      mainFilter.Q.value = family === "drizzle" ? 0.9 : 0.55;

      if (family === "rain") {
        const lowNoise = ctx.createBufferSource();
        lowNoise.buffer = noiseBuffer;
        lowNoise.loop = true;
        const lowPass = ctx.createBiquadFilter();
        lowPass.type = "lowpass";
        lowPass.frequency.value = 340;
        const lowGain = ctx.createGain();
        lowGain.gain.value = 0.45;
        lowNoise.connect(lowPass).connect(lowGain).connect(master);
        lowNoise.start();
        this.activeNodes.push(lowNoise, lowPass, lowGain);
      }

      const dropInterval = window.setInterval(() => {
        if (!this.ctx || !this.isRunning || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const dropGain = this.ctx.createGain();
        osc.type = "sine";
        const ratio = preset.scale[Math.floor(Math.random() * preset.scale.length)] ?? 1;
        const baseFreq = (family === "drizzle" ? 850 : 600) * ratio + Math.random() * 240;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.38, now + 0.06);
        dropGain.gain.setValueAtTime(0.001, now);
        dropGain.gain.linearRampToValueAtTime(0.04, now + 0.008);
        dropGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.095);
        osc.connect(dropGain).connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.11);
      }, preset.tempoMs);
      this.activeIntervals.push(dropInterval);
    } else if (family === "mist" || family === "breeze" || family === "petals") {
      mainFilter.type = family === "mist" ? "lowpass" : "bandpass";
      mainFilter.frequency.value = preset.filterHz;
      mainFilter.Q.value = family === "breeze" ? 1.4 : 0.85;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = family === "petals" ? 0.25 : 0.15;
      lfoGain.gain.value = family === "petals" ? 420 : 180;
      lfo.connect(lfoGain).connect(mainFilter.frequency);
      lfo.start();
      this.activeNodes.push(lfo, lfoGain);
    } else if (family === "fireflies") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = preset.filterHz;

      const chirpInterval = window.setInterval(() => {
        if (!this.ctx || !this.isRunning || !this.masterGain) return;
        const now = this.ctx.currentTime;
        for (let pulse = 0; pulse < 3; pulse++) {
          const t = now + pulse * 0.055;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = 3850 + (Math.random() * 140 - 70);
          gain.gain.setValueAtTime(0.0005, t);
          gain.gain.linearRampToValueAtTime(0.024, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.042);
          osc.connect(gain).connect(this.masterGain);
          osc.start(t);
          osc.stop(t + 0.05);
        }
      }, preset.tempoMs);
      this.activeIntervals.push(chirpInterval);
    } else if (family === "snow") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = preset.filterHz;
    } else if (family === "drone") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = preset.filterHz;

      // Soft warm Tanpura / Fifths drone bed (Sa - Pa - Sa)
      [1, 1.5, 2].forEach((mult, idx) => {
        const dOsc = ctx.createOscillator();
        const dGain = ctx.createGain();
        dOsc.type = idx === 1 ? "triangle" : "sine";
        dOsc.frequency.value = preset.baseHz * mult;
        dGain.gain.value = idx === 0 ? 0.075 : 0.045;
        dOsc.connect(dGain).connect(master);
        dOsc.start();
        this.activeNodes.push(dOsc, dGain);
      });

      const droneMelody = window.setInterval(() => {
        const ratio = preset.scale[Math.floor(Math.random() * preset.scale.length)] ?? 1;
        this.triggerPluckNote(preset.baseHz * 2 * ratio, 2.6, "sine", 0.04);
      }, preset.tempoMs);
      this.activeIntervals.push(droneMelody);
    } else if (family === "raga") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = preset.filterHz;

      // Gentle foundational Tanpura root + 5th
      [0.5, 0.75].forEach((mult) => {
        const dOsc = ctx.createOscillator();
        const dGain = ctx.createGain();
        dOsc.type = "sine";
        dOsc.frequency.value = preset.baseHz * mult;
        dGain.gain.value = 0.04;
        dOsc.connect(dGain).connect(master);
        dOsc.start();
        this.activeNodes.push(dOsc, dGain);
      });

      let step = 0;
      this.triggerPluckNote(preset.baseHz, 1.8, "triangle", 0.055);
      const ragaInterval = window.setInterval(() => {
        const idx = (step + Math.floor(Math.random() * 2)) % preset.scale.length;
        step += 1;
        const ratio = preset.scale[idx] ?? 1;
        this.triggerPluckNote(preset.baseHz * ratio, 2.1, "triangle", 0.052);
      }, preset.tempoMs);
      this.activeIntervals.push(ragaInterval);
    } else {
      // "bells" or "stars": warm resonant bell / harmonic notes
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = preset.filterHz;

      this.triggerPluckNote(preset.baseHz, 2.4, "sine", 0.05);
      const chimeInterval = window.setInterval(() => {
        const ratio = preset.scale[Math.floor(Math.random() * preset.scale.length)] ?? 1;
        const octave = family === "stars" ? 2 : 1;
        this.triggerPluckNote(preset.baseHz * octave * ratio, 2.5, "sine", 0.048);
      }, preset.tempoMs);
      this.activeIntervals.push(chimeInterval);
    }

    noise.connect(mainFilter).connect(bedGain).connect(master);
    noise.start();
    this.activeNodes.push(noise, mainFilter, bedGain);
  }

  public stop() {
    this.isRunning = false;
    this.currentKey = "";
    this.teardownGraph();
    this.masterGain = null;
  }
}

export const weatherSoundEngine = new ProceduralWeatherAudio();
