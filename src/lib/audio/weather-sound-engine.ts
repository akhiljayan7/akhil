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

class ProceduralWeatherAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private activeIntervals: number[] = [];
  private currentMode: WeatherAudioMode = "off";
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

  public start(mode: WeatherAudioMode) {
    const effectiveMode: WeatherAudioMode = mode === "off" ? "breeze" : mode;
    if (this.isRunning && this.currentMode === effectiveMode) return;

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.teardownGraph();
    this.isRunning = true;
    this.currentMode = effectiveMode;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(effectiveMode === "snow" ? 0.24 : 0.32, ctx.currentTime + 0.6);
    master.connect(ctx.destination);
    this.masterGain = master;
    this.activeNodes.push(master);

    const noiseBuffer = this.createPinkNoiseBuffer(ctx, 4);
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const mainFilter = ctx.createBiquadFilter();
    const bedGain = ctx.createGain();

    if (effectiveMode === "rain") {
      mainFilter.type = "bandpass";
      mainFilter.frequency.value = 1100;
      mainFilter.Q.value = 0.55;
      bedGain.gain.value = 0.55;

      // Extra low rumble for steady monsoon downpour depth
      const lowNoise = ctx.createBufferSource();
      lowNoise.buffer = noiseBuffer;
      lowNoise.loop = true;
      const lowPass = ctx.createBiquadFilter();
      lowPass.type = "lowpass";
      lowPass.frequency.value = 340;
      const lowGain = ctx.createGain();
      lowGain.gain.value = 0.5;
      lowNoise.connect(lowPass).connect(lowGain).connect(master);
      lowNoise.start();
      this.activeNodes.push(lowNoise, lowPass, lowGain);

      // Gentle raindrop plinks
      const dropInterval = window.setInterval(() => {
        if (!this.ctx || !this.isRunning || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const dropGain = this.ctx.createGain();
        osc.type = "sine";
        const baseFreq = 650 + Math.random() * 950;
        osc.frequency.setValueAtTime(baseFreq, now);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.06);
        dropGain.gain.setValueAtTime(0.001, now);
        dropGain.gain.linearRampToValueAtTime(0.045, now + 0.008);
        dropGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.09);
        osc.connect(dropGain).connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.1);
      }, 280);
      this.activeIntervals.push(dropInterval);
    } else if (effectiveMode === "mist") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = 380;
      mainFilter.Q.value = 0.8;
      bedGain.gain.value = 0.65;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.12;
      lfoGain.gain.value = 160;
      lfo.connect(lfoGain).connect(mainFilter.frequency);
      lfo.start();
      this.activeNodes.push(lfo, lfoGain);
    } else if (effectiveMode === "breeze") {
      mainFilter.type = "bandpass";
      mainFilter.frequency.value = 440;
      mainFilter.Q.value = 1.4;
      bedGain.gain.value = 0.6;

      const gustLfo = ctx.createOscillator();
      const gustDepth = ctx.createGain();
      gustLfo.frequency.value = 0.18;
      gustDepth.gain.value = 240;
      gustLfo.connect(gustDepth).connect(mainFilter.frequency);
      gustLfo.start();
      this.activeNodes.push(gustLfo, gustDepth);
    } else if (effectiveMode === "petals") {
      mainFilter.type = "bandpass";
      mainFilter.frequency.value = 1450;
      mainFilter.Q.value = 0.9;
      bedGain.gain.value = 0.38;

      const rustleLfo = ctx.createOscillator();
      const rustleDepth = ctx.createGain();
      rustleLfo.frequency.value = 0.25;
      rustleDepth.gain.value = 450;
      rustleLfo.connect(rustleDepth).connect(mainFilter.frequency);
      rustleLfo.start();
      this.activeNodes.push(rustleLfo, rustleDepth);
    } else if (effectiveMode === "fireflies") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = 420;
      bedGain.gain.value = 0.28;

      // Evening cricket chirps
      const chirpInterval = window.setInterval(() => {
        if (!this.ctx || !this.isRunning || !this.masterGain) return;
        const now = this.ctx.currentTime;
        for (let pulse = 0; pulse < 3; pulse++) {
          const t = now + pulse * 0.055;
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = "triangle";
          osc.frequency.value = 3950 + (Math.random() * 120 - 60);
          gain.gain.setValueAtTime(0.0005, t);
          gain.gain.linearRampToValueAtTime(0.024, t + 0.012);
          gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.042);
          osc.connect(gain).connect(this.masterGain);
          osc.start(t);
          osc.stop(t + 0.05);
        }
      }, 1500);
      this.activeIntervals.push(chirpInterval);
    } else if (effectiveMode === "snow") {
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = 260;
      bedGain.gain.value = 0.42;
    } else {
      // "stars": quiet night wind + gentle sparse celestial bell harmonic
      mainFilter.type = "lowpass";
      mainFilter.frequency.value = 320;
      bedGain.gain.value = 0.3;

      const starNotes = [523.25, 659.25, 783.99, 987.77];
      const chimeInterval = window.setInterval(() => {
        if (!this.ctx || !this.isRunning || !this.masterGain) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = starNotes[Math.floor(Math.random() * starNotes.length)] ?? 659.25;
        gain.gain.setValueAtTime(0.0005, now);
        gain.gain.linearRampToValueAtTime(0.032, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0005, now + 1.8);
        osc.connect(gain).connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 1.9);
      }, 2400);
      this.activeIntervals.push(chimeInterval);
    }

    noise.connect(mainFilter).connect(bedGain).connect(master);
    noise.start();
    this.activeNodes.push(noise, mainFilter, bedGain);
  }

  public stop() {
    this.isRunning = false;
    this.currentMode = "off";
    this.teardownGraph();
    this.masterGain = null;
  }
}

export const weatherSoundEngine = new ProceduralWeatherAudio();
