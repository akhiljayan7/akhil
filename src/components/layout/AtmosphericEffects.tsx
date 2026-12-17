"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import {
  CloudFog,
  CloudRain,
  Flower2,
  MoonStar,
  Palette,
  Pause,
  Play,
  Snowflake,
  Sparkles,
  Wind,
  X,
} from "lucide-react";
import { notifyFeedback } from "@/lib/feedback";
import { playVinylCrackSound, playVinylDropSound } from "@/lib/audio/kerala-heritage-tracks";
import {
  getWeatherDefaultPresetId,
  HERITAGE_SOUND_PRESETS,
  weatherSoundEngine,
} from "@/lib/audio/weather-sound-engine";

export type WeatherEffectMode =
  | "rain"
  | "snow"
  | "petals"
  | "fireflies"
  | "mist"
  | "stars"
  | "breeze"
  | "off";
export type ScenePaletteMode = "monsoon" | "terracotta" | "winter" | "festival";

interface AtmosphereState {
  effect: WeatherEffectMode;
  palette: ScenePaletteMode;
  soundPlaying: boolean;
  soundPresetId: number | null;
  activeSoundTitle: string;
  setEffect: (effect: WeatherEffectMode, silent?: boolean) => void;
  setPalette: (palette: ScenePaletteMode) => void;
  toggleSound: () => void;
  selectSoundPreset: (presetId: number | null) => void;
  nextSoundPreset: () => void;
  prevSoundPreset: () => void;
  shuffleSoundPreset: () => void;
}

const STORAGE_KEY = "akhiltj_atmosphere_v1";
const SOUND_OFF_PREF_KEY = "akhiltj:weather_sound_off:v2";
const SOUND_PRESET_KEY = "akhiltj:sound_preset_id:v1";

export const WEATHER_OPTIONS: ReadonlyArray<{
  id: WeatherEffectMode;
  label: string;
  shortLabel: string;
}> = [
  { id: "rain", label: "Rain", shortLabel: "Rain" },
  { id: "snow", label: "Snow", shortLabel: "Snow" },
  { id: "petals", label: "Leaves", shortLabel: "Leaves" },
  { id: "fireflies", label: "Fireflies", shortLabel: "Fireflies" },
  { id: "mist", label: "Mist", shortLabel: "Mist" },
  { id: "stars", label: "Stars", shortLabel: "Stars" },
  { id: "breeze", label: "Breeze", shortLabel: "Breeze" },
  { id: "off", label: "Weather off", shortLabel: "Off" },
];

export const PALETTE_OPTIONS: ReadonlyArray<{
  id: ScenePaletteMode;
  label: string;
  swatch: string;
  suggestedEffect: WeatherEffectMode;
}> = [
  {
    id: "monsoon",
    label: "Monsoon Emerald",
    swatch: "linear-gradient(135deg, #0d9488, #f59e0b)",
    suggestedEffect: "rain",
  },
  {
    id: "terracotta",
    label: "Terracotta Gallery",
    swatch: "linear-gradient(135deg, #ea580c, #db2777)",
    suggestedEffect: "petals",
  },
  {
    id: "winter",
    label: "Winter Archive",
    swatch: "linear-gradient(135deg, #2563eb, #06b6d4)",
    suggestedEffect: "snow",
  },
  {
    id: "festival",
    label: "Kerala Twilight",
    swatch: "linear-gradient(135deg, #312e81, #f59e0b)",
    suggestedEffect: "fireflies",
  },
];

const AtmosphereContext = createContext<AtmosphereState>({
  effect: "rain",
  palette: "monsoon",
  soundPlaying: false,
  soundPresetId: null,
  activeSoundTitle: "Kerala Monsoon Rain",
  setEffect: () => {},
  setPalette: () => {},
  toggleSound: () => {},
  selectSoundPreset: () => {},
  nextSoundPreset: () => {},
  prevSoundPreset: () => {},
  shuffleSoundPreset: () => {},
});

export function useAtmosphere() {
  return useContext(AtmosphereContext);
}

interface DropParticle {
  x: number;
  y: number;
  len: number;
  speed: number;
  wind: number;
  alpha: number;
  width: number;
}

interface FlakeParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftAmp: number;
  alpha: number;
}

interface PetalParticle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  color: string;
  phase: number;
}

interface FireflyParticle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  pulsePhase: number;
  pulseSpeed: number;
  color: string;
}

interface SplashRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

function WeatherIcon({ mode, size = 15 }: { mode: WeatherEffectMode; size?: number }) {
  switch (mode) {
    case "rain":
      return <CloudRain size={size} aria-hidden="true" />;
    case "snow":
      return <Snowflake size={size} aria-hidden="true" />;
    case "petals":
      return <Flower2 size={size} aria-hidden="true" />;
    case "fireflies":
      return <Sparkles size={size} aria-hidden="true" />;
    case "mist":
      return <CloudFog size={size} aria-hidden="true" />;
    case "stars":
      return <MoonStar size={size} aria-hidden="true" />;
    case "breeze":
      return <Wind size={size} aria-hidden="true" />;
    case "off":
      return <Pause size={size} aria-hidden="true" />;
  }
}

export function AtmosphereProvider({
  children,
  defaultPalette = "monsoon",
  defaultEffect = "rain",
}: {
  children: ReactNode;
  defaultPalette?: ScenePaletteMode;
  defaultEffect?: WeatherEffectMode;
}) {
  const pathname = usePathname() || "/";
  const isAdminRoute = pathname.startsWith("/admin");

  const [effect, setEffectState] = useState<WeatherEffectMode>(defaultEffect);
  const [palette, setPaletteState] = useState<ScenePaletteMode>(defaultPalette);
  const [lastActiveEffect, setLastActiveEffect] = useState<Exclude<WeatherEffectMode, "off">>(
    defaultEffect === "off" ? "rain" : defaultEffect
  );
  const [soundPlaying, setSoundPlaying] = useState(false);
  const [soundPresetId, setSoundPresetId] = useState<number | null>(null);
  const userAudioEnabledRef = useRef(false);
  const [hydrated, setHydrated] = useState(false);

  const resolvedPresetId = soundPresetId ?? getWeatherDefaultPresetId(effect);
  const activeSoundTitle =
    HERITAGE_SOUND_PRESETS.find((item) => item.id === resolvedPresetId)?.title ??
    "Kerala Monsoon Rain";

  useEffect(() => {
    let savedEffect: WeatherEffectMode | null = null;
    let savedPalette: ScenePaletteMode | null = null;
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { effect?: string; palette?: string };
        if (
          parsed.effect === "rain" ||
          parsed.effect === "snow" ||
          parsed.effect === "petals" ||
          parsed.effect === "fireflies" ||
          parsed.effect === "mist" ||
          parsed.effect === "stars" ||
          parsed.effect === "breeze" ||
          parsed.effect === "off"
        ) {
          savedEffect = parsed.effect;
        }
        if (
          parsed.palette === "monsoon" ||
          parsed.palette === "terracotta" ||
          parsed.palette === "winter" ||
          parsed.palette === "festival"
        ) {
          savedPalette = parsed.palette;
        }
      }
      const savedSoundOff = window.localStorage.getItem(SOUND_OFF_PREF_KEY);
      if (savedSoundOff === "false") {
        userAudioEnabledRef.current = true;
      }
      const rawPreset = window.localStorage.getItem(SOUND_PRESET_KEY);
      if (rawPreset) {
        const num = Number.parseInt(rawPreset, 10);
        if (Number.isInteger(num) && num >= 1 && num <= HERITAGE_SOUND_PRESETS.length) {
          setSoundPresetId(num);
        }
      }
    } catch {
      // Ignore storage access restriction errors gracefully
    }

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resolvedEffect = savedEffect ?? (prefersReduced ? "off" : defaultEffect);
    const resolvedPalette = savedPalette ?? defaultPalette;

    setEffectState(resolvedEffect);
    setPaletteState(resolvedPalette);
    if (resolvedEffect !== "off") {
      setLastActiveEffect(resolvedEffect);
    }
    setHydrated(true);

    return () => {
      weatherSoundEngine.stop();
    };
  }, [defaultEffect, defaultPalette]);

  useEffect(() => {
    if (!soundPlaying || isAdminRoute) {
      weatherSoundEngine.stop();
      return;
    }
    if (effect === "off" && soundPresetId === null) {
      weatherSoundEngine.stop();
      return;
    }
    weatherSoundEngine.start(effect, soundPresetId);
  }, [effect, soundPlaying, soundPresetId, isAdminRoute]);

  useEffect(() => {
    if (!userAudioEnabledRef.current || soundPlaying || isAdminRoute) return;
    const onFirstGesture = () => {
      if (!userAudioEnabledRef.current) return;
      if (effect !== "off" || soundPresetId !== null) {
        weatherSoundEngine.start(effect, soundPresetId);
      }
      setSoundPlaying(true);
    };
    window.addEventListener("pointerdown", onFirstGesture, { once: true, passive: true });
    return () => {
      window.removeEventListener("pointerdown", onFirstGesture);
    };
  }, [effect, soundPlaying, soundPresetId, isAdminRoute]);

  useEffect(() => {
    if (!hydrated || typeof document === "undefined") return;
    if (isAdminRoute) {
      delete document.documentElement.dataset.scenePalette;
      return;
    }
    document.documentElement.dataset.scenePalette = palette;
  }, [palette, hydrated, isAdminRoute]);

  const persistUserChoice = useCallback(
    (nextEffect: WeatherEffectMode, nextPalette: ScenePaletteMode) => {
      try {
        window.localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ effect: nextEffect, palette: nextPalette })
        );
      } catch {
        // Ignore storage access errors
      }
    },
    []
  );

  const setEffect = useCallback(
    (next: WeatherEffectMode, silent = false) => {
      setEffectState(next);
      if (next !== "off") {
        setLastActiveEffect(next);
      }
      persistUserChoice(next, palette);
      if (!silent) {
        const optionLabel = WEATHER_OPTIONS.find((item) => item.id === next)?.label ?? next;
        notifyFeedback(`Updated weather: ${optionLabel}.`, "success");
      }
    },
    [palette, persistUserChoice]
  );

  const setPalette = useCallback(
    (next: ScenePaletteMode) => {
      setPaletteState(next);
      persistUserChoice(effect, next);
      const paletteLabel = PALETTE_OPTIONS.find((item) => item.id === next)?.label ?? next;
      notifyFeedback(`Updated: Colour theme set to ${paletteLabel}.`, "success");
    },
    [effect, persistUserChoice]
  );

  const toggleSound = useCallback(() => {
    if (soundPlaying) {
      userAudioEnabledRef.current = false;
      playVinylCrackSound();
      weatherSoundEngine.stop();
      setSoundPlaying(false);
      notifyFeedback("Sound muted.", "info");
      try {
        window.localStorage.setItem(SOUND_OFF_PREF_KEY, "true");
      } catch {
        // Ignore
      }
      return;
    }

    userAudioEnabledRef.current = true;
    playVinylDropSound();
    setSoundPlaying(true);
    weatherSoundEngine.start(effect, soundPresetId);
    notifyFeedback(`Playing: ${activeSoundTitle}.`, "success");
    try {
      window.localStorage.setItem(SOUND_OFF_PREF_KEY, "false");
    } catch {
      // Ignore
    }
  }, [soundPlaying, effect, soundPresetId, activeSoundTitle]);

  const selectSoundPreset = useCallback(
    (presetId: number | null) => {
      setSoundPresetId(presetId);
      try {
        if (presetId === null) {
          window.localStorage.removeItem(SOUND_PRESET_KEY);
        } else {
          window.localStorage.setItem(SOUND_PRESET_KEY, String(presetId));
        }
      } catch {
        // Ignore
      }
      const nextId = presetId ?? getWeatherDefaultPresetId(effect);
      const found = HERITAGE_SOUND_PRESETS.find((item) => item.id === nextId);
      if (!soundPlaying) {
        userAudioEnabledRef.current = true;
        playVinylDropSound();
        setSoundPlaying(true);
        try {
          window.localStorage.setItem(SOUND_OFF_PREF_KEY, "false");
        } catch {
          // Ignore
        }
      }
      weatherSoundEngine.start(effect, presetId);
      notifyFeedback(`Sound track: ${found?.title ?? "Weather Ambience"}.`, "success");
    },
    [effect, soundPlaying]
  );

  const nextSoundPreset = useCallback(() => {
    const current = soundPresetId ?? getWeatherDefaultPresetId(effect);
    const next = current >= HERITAGE_SOUND_PRESETS.length ? 1 : current + 1;
    selectSoundPreset(next);
  }, [soundPresetId, effect, selectSoundPreset]);

  const prevSoundPreset = useCallback(() => {
    const current = soundPresetId ?? getWeatherDefaultPresetId(effect);
    const prev = current <= 1 ? HERITAGE_SOUND_PRESETS.length : current - 1;
    selectSoundPreset(prev);
  }, [soundPresetId, effect, selectSoundPreset]);

  const shuffleSoundPreset = useCallback(() => {
    const current = soundPresetId ?? getWeatherDefaultPresetId(effect);
    let randomId = current;
    while (randomId === current) {
      randomId = Math.floor(Math.random() * HERITAGE_SOUND_PRESETS.length) + 1;
    }
    selectSoundPreset(randomId);
  }, [soundPresetId, effect, selectSoundPreset]);

  const value = useMemo(
    () => ({
      effect,
      palette,
      soundPlaying,
      soundPresetId,
      activeSoundTitle,
      setEffect,
      setPalette,
      toggleSound,
      selectSoundPreset,
      nextSoundPreset,
      prevSoundPreset,
      shuffleSoundPreset,
    }),
    [
      effect,
      palette,
      soundPlaying,
      soundPresetId,
      activeSoundTitle,
      setEffect,
      setPalette,
      toggleSound,
      selectSoundPreset,
      nextSoundPreset,
      prevSoundPreset,
      shuffleSoundPreset,
    ]
  );

  return (
    <AtmosphereContext.Provider value={value}>
      {!isAdminRoute ? (
        <>
          <div
            aria-hidden="true"
            className={`no-print pointer-events-none fixed inset-0 -z-10 overflow-hidden ${
              effect !== "off" ? "scene-backdrop-animated" : ""
            }`}
          >
            <div className="scene-backdrop-orb-a" />
            <div className="scene-backdrop-orb-b" />
            <div className="scene-backdrop-orb-c" />
          </div>
          <AtmosphericParticleCanvas effect={effect} palette={palette} />
        </>
      ) : null}

      {children}

      {!isAdminRoute ? (
        <AtmosphereFloatingDock
          effect={effect}
          palette={palette}
          lastActiveEffect={lastActiveEffect}
          setEffect={setEffect}
          setPalette={setPalette}
        />
      ) : null}
    </AtmosphereContext.Provider>
  );
}

function AtmosphericParticleCanvas({
  effect,
  palette,
}: {
  effect: WeatherEffectMode;
  palette: ScenePaletteMode;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (effect === "off") {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = width < 640 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = width < 640 ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const scaleCount = (desktopCount: number) =>
      width < 640 ? Math.max(18, Math.round(desktopCount * 0.45)) : Math.round(desktopCount * 0.72);

    const drops: DropParticle[] =
      effect === "rain"
        ? Array.from({ length: scaleCount(96) }, () => ({
            x: Math.random() * (width + 120) - 60,
            y: Math.random() * height,
            len: 14 + Math.random() * 20,
            speed: 480 + Math.random() * 340,
            wind: -75 - Math.random() * 35,
            alpha: 0.16 + Math.random() * 0.34,
            width: Math.random() < 0.35 ? 1.5 : 1,
          }))
        : [];
    const ripples: SplashRipple[] = [];

    const flakes: FlakeParticle[] =
      effect === "snow"
        ? Array.from({ length: scaleCount(84) }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: 1.8 + Math.random() * 3.8,
            speedY: 28 + Math.random() * 44,
            driftPhase: Math.random() * Math.PI * 2,
            driftAmp: 12 + Math.random() * 24,
            alpha: 0.48 + Math.random() * 0.45,
          }))
        : [];

    const petalColors = ["#f59e0b", "#ea580c", "#e11d48", "#10b981", "#fb7185"] as const;
    const petals: PetalParticle[] =
      effect === "petals"
        ? Array.from({ length: scaleCount(38) }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: 5 + Math.random() * 6,
            speedY: 36 + Math.random() * 36,
            speedX: -12 + Math.random() * 34,
            angle: Math.random() * Math.PI * 2,
            spin: (Math.random() - 0.5) * 2.1,
            color: petalColors[i % petalColors.length] ?? "#f59e0b",
            phase: Math.random() * Math.PI * 2,
          }))
        : [];

    const fireflyColors = ["#fbbf24", "#34d399", "#38bdf8", "#f472b6"] as const;
    const fireflySprites =
      effect === "fireflies"
        ? fireflyColors.map((color) => {
            const off = document.createElement("canvas");
            off.width = 48;
            off.height = 48;
            const octx = off.getContext("2d");
            if (octx) {
              const g = octx.createRadialGradient(24, 24, 0, 24, 24, 24);
              g.addColorStop(0, color);
              g.addColorStop(1, "rgba(255, 255, 255, 0)");
              octx.fillStyle = g;
              octx.beginPath();
              octx.arc(24, 24, 24, 0, Math.PI * 2);
              octx.fill();
            }
            return off;
          })
        : [];
    const fireflies: FireflyParticle[] =
      effect === "fireflies"
        ? Array.from({ length: scaleCount(38) }, (_, i) => ({
            x: Math.random() * width,
            y: Math.random() * height,
            radius: 2.2 + Math.random() * 3.4,
            vx: (Math.random() - 0.5) * 24,
            vy: -8 - Math.random() * 18,
            pulsePhase: Math.random() * Math.PI * 2,
            pulseSpeed: 1.1 + Math.random() * 1.2,
            color: fireflyColors[i % fireflyColors.length] ?? "#fbbf24",
          }))
        : [];

    const mistSprite =
      effect === "mist"
        ? (() => {
            const off = document.createElement("canvas");
            off.width = 240;
            off.height = 120;
            const octx = off.getContext("2d");
            if (octx) {
              const g = octx.createRadialGradient(120, 60, 14, 120, 60, 118);
              g.addColorStop(0, "rgba(226, 232, 240, 0.72)");
              g.addColorStop(0.45, "rgba(148, 163, 184, 0.42)");
              g.addColorStop(0.75, "rgba(15, 118, 110, 0.16)");
              g.addColorStop(1, "rgba(148, 163, 184, 0)");
              octx.fillStyle = g;
              octx.fillRect(0, 0, 240, 120);
            }
            return off;
          })()
        : null;
    const mistPuffs =
      effect === "mist"
        ? Array.from({ length: scaleCount(26) }, (_, idx) => ({
            x: (width / 10) * (idx % 10) + Math.random() * 80,
            y: (height / 6) * (idx % 6) + Math.random() * 50,
            w: 280 + Math.random() * 260,
            h: 130 + Math.random() * 110,
            vx: 22 + Math.random() * 26,
            driftPhase: Math.random() * Math.PI * 2,
            alpha: 0.45 + Math.random() * 0.35,
          }))
        : [];
    const mistDroplets =
      effect === "mist"
        ? Array.from({ length: scaleCount(55) }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 1 + Math.random() * 1.8,
            vx: 24 + Math.random() * 28,
            vy: -4 + Math.random() * 10,
          }))
        : [];

    const starField =
      effect === "stars"
        ? Array.from({ length: scaleCount(85) }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            r: 1.4 + Math.random() * 2.6,
            phase: Math.random() * Math.PI * 2,
            speed: 1.8 + Math.random() * 2.2,
          }))
        : [];

    const breezeStreaks =
      effect === "breeze"
        ? Array.from({ length: scaleCount(42) }, () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            len: 60 + Math.random() * 95,
            vx: 155 + Math.random() * 160,
            vy: -12 + Math.random() * 24,
            wave: Math.random() * Math.PI * 2,
          }))
        : [];

    let animId = 0;
    let lastTime = performance.now();
    let totalTime = 0;
    let running = !document.hidden;

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      totalTime += dt;

      ctx.clearRect(0, 0, width, height);

      if (effect === "rain") {
        const isDarkTheme = palette === "festival";
        const baseColor = isDarkTheme ? "165, 243, 252" : "15, 118, 110";
        ctx.lineCap = "round";
        ctx.lineWidth = 1.2;
        ctx.strokeStyle = `rgba(${baseColor}, 0.28)`;
        ctx.beginPath();

        for (const drop of drops) {
          drop.x += drop.wind * dt;
          drop.y += drop.speed * dt;

          const angleScale = drop.len / drop.speed;
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x + drop.wind * angleScale, drop.y + drop.len);

          if (drop.y > height - 18 && Math.random() < 0.07 && ripples.length < 18) {
            ripples.push({
              x: drop.x,
              y: height - 8 - Math.random() * 24,
              radius: 1.5,
              maxRadius: 9 + Math.random() * 8,
              alpha: 0.34,
            });
          }

          if (drop.y > height + 24 || drop.x < -80) {
            drop.y = -20 - Math.random() * 40;
            drop.x = Math.random() * (width + 140) - 20;
          }
        }
        ctx.stroke();

        for (let i = ripples.length - 1; i >= 0; i--) {
          const r = ripples[i];
          if (!r) continue;
          r.radius += dt * 26;
          r.alpha -= dt * 0.72;
          if (r.alpha <= 0.02 || r.radius >= r.maxRadius) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(${baseColor}, ${r.alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.32, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      } else if (effect === "snow") {
        const isDarkTheme = palette === "festival";
        ctx.fillStyle = isDarkTheme ? "rgba(255, 255, 255, 0.78)" : "rgba(255, 255, 255, 0.88)";
        ctx.strokeStyle = isDarkTheme
          ? "rgba(147, 197, 253, 0.28)"
          : "rgba(59, 130, 246, 0.3)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        for (const f of flakes) {
          f.y += f.speedY * dt;
          const sway = Math.cos(totalTime * 1.15 + f.driftPhase) * f.driftAmp * dt;
          f.x += sway;

          if (f.y > height + 10) {
            f.y = -10;
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;

          ctx.moveTo(f.x + f.radius, f.y);
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.stroke();
      } else if (effect === "petals") {
        ctx.globalAlpha = 0.72;
        for (const p of petals) {
          p.y += p.speedY * dt;
          p.x += (p.speedX + Math.sin(totalTime * 1.4 + p.phase) * 22) * dt;
          p.angle += p.spin * dt;

          if (p.y > height + 18) {
            p.y = -16;
            p.x = Math.random() * width;
          }
          if (p.x > width + 18) p.x = -16;
          if (p.x < -18) p.x = width + 16;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.angle);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.quadraticCurveTo(0, -p.size * 0.72, p.size, 0);
          ctx.quadraticCurveTo(0, p.size * 0.72, -p.size, 0);
          ctx.fill();
          ctx.restore();
        }
        ctx.globalAlpha = 1;
      } else if (effect === "fireflies") {
        for (let i = 0; i < fireflies.length; i++) {
          const fly = fireflies[i];
          if (!fly) continue;
          fly.x += (fly.vx + Math.sin(totalTime * 0.9 + fly.pulsePhase) * 14) * dt;
          fly.y += fly.vy * dt;

          if (fly.y < -20) {
            fly.y = height + 16;
            fly.x = Math.random() * width;
          }
          if (fly.x > width + 20) fly.x = -16;
          if (fly.x < -20) fly.x = width + 16;

          const glow = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(totalTime * fly.pulseSpeed + fly.pulsePhase));
          const sprite = fireflySprites[i % fireflySprites.length];
          if (sprite) {
            const drawRadius = fly.radius * 4.2;
            ctx.globalAlpha = glow;
            ctx.drawImage(sprite, fly.x - drawRadius, fly.y - drawRadius, drawRadius * 2, drawRadius * 2);
          }
        }
        ctx.globalAlpha = 1;
      } else if (effect === "mist" && mistSprite) {
        // Subtle cool fog veil at bottom & top edges so mist reads clearly over bright cards
        const fogGrad = ctx.createLinearGradient(0, 0, 0, height);
        fogGrad.addColorStop(0, "rgba(100, 116, 139, 0.14)");
        fogGrad.addColorStop(0.55, "rgba(148, 163, 184, 0.08)");
        fogGrad.addColorStop(1, "rgba(71, 85, 105, 0.22)");
        ctx.fillStyle = fogGrad;
        ctx.fillRect(0, 0, width, height);

        for (const puff of mistPuffs) {
          puff.x += puff.vx * dt;
          const bobY = puff.y + Math.sin(totalTime * 0.7 + puff.driftPhase) * 10;
          if (puff.x - puff.w / 2 > width) {
            puff.x = -puff.w / 2;
            puff.y = Math.random() * height;
          }
          ctx.globalAlpha = puff.alpha;
          ctx.drawImage(mistSprite, puff.x - puff.w / 2, bobY - puff.h / 2, puff.w, puff.h);
        }
        ctx.globalAlpha = 1;

        ctx.fillStyle = "rgba(15, 118, 110, 0.24)";
        ctx.beginPath();
        for (const drop of mistDroplets) {
          drop.x += drop.vx * dt;
          drop.y += drop.vy * dt;
          if (drop.x > width + 8) drop.x = -8;
          if (drop.y > height + 8) drop.y = -8;
          if (drop.y < -8) drop.y = height + 8;
          ctx.moveTo(drop.x + drop.r, drop.y);
          ctx.arc(drop.x, drop.y, drop.r, 0, Math.PI * 2);
        }
        ctx.fill();
      } else if (effect === "stars") {
        const isDarkTheme = palette === "festival";
        const starRgb = isDarkTheme ? "253, 224, 71" : "29, 78, 216";
        for (const s of starField) {
          const twinkle = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(totalTime * s.speed + s.phase));
          ctx.fillStyle = `rgba(${starRgb}, ${twinkle})`;
          ctx.strokeStyle = `rgba(${starRgb}, ${twinkle * 0.85})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
          if (s.r > 2.4) {
            const ray = s.r * 2.4;
            ctx.beginPath();
            ctx.moveTo(s.x - ray, s.y);
            ctx.lineTo(s.x + ray, s.y);
            ctx.moveTo(s.x, s.y - ray);
            ctx.lineTo(s.x, s.y + ray);
            ctx.stroke();
          }
        }
      } else if (effect === "breeze") {
        const isDarkTheme = palette === "festival";
        ctx.strokeStyle = isDarkTheme ? "rgba(186, 230, 253, 0.42)" : "rgba(15, 118, 110, 0.32)";
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        for (const b of breezeStreaks) {
          b.x += b.vx * dt;
          b.y += (b.vy + Math.sin(totalTime * 2 + b.wave) * 18) * dt;
          if (b.x > width + b.len) {
            b.x = -b.len;
            b.y = Math.random() * height;
          }
          ctx.moveTo(b.x, b.y);
          ctx.quadraticCurveTo(b.x + b.len * 0.5, b.y - 10, b.x + b.len, b.y + 3);
        }
        ctx.stroke();
      }

      animId = window.requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(animId);
      } else {
        running = true;
        lastTime = performance.now();
        animId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", handleVisibility);
    if (running) {
      animId = window.requestAnimationFrame(tick);
    }

    return () => {
      running = false;
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [effect, palette]);

  if (effect === "off") return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-20"
    />
  );
}

function AtmosphereFloatingDock({
  effect,
  palette,
  lastActiveEffect,
  setEffect,
  setPalette,
}: {
  effect: WeatherEffectMode;
  palette: ScenePaletteMode;
  lastActiveEffect: Exclude<WeatherEffectMode, "off">;
  setEffect: (effect: WeatherEffectMode, silent?: boolean) => void;
  setPalette: (palette: ScenePaletteMode) => void;
}) {
  const [open, setOpen] = useState(false);
  const currentOption = WEATHER_OPTIONS.find((item) => item.id === effect) ?? {
    id: "rain" as const,
    label: "Monsoon Rain",
    shortLabel: "Rain",
  };
  const currentPalette = PALETTE_OPTIONS.find((item) => item.id === palette) ?? {
    id: "monsoon" as const,
    label: "Monsoon Emerald",
    swatch: "linear-gradient(135deg, #0d9488, #f59e0b)",
    suggestedEffect: "rain" as const,
  };
  const isPaused = effect === "off";

  return (
    <div className="no-print fixed bottom-5 left-[156px] z-40 hidden md:block">
      {open ? (
        <section
          aria-label="Scene colors and weather animations"
          className="frosted-pill absolute bottom-14 left-0 w-[min(84vw,300px)] rounded-[14px] p-3.5 shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-2">
            <p className="text-xs font-bold tracking-[-0.01em] text-black">
              Scene and weather effects
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close scene controls"
              className="rounded-md p-1 text-black/60 hover:bg-black/5 hover:text-black"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2.5">
            <p className="text-[11px] font-semibold text-[#475569]">Weather symbol</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {WEATHER_OPTIONS.map((item) => {
                const active = effect === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    aria-label={item.label}
                    title={item.label}
                    onClick={() => setEffect(item.id)}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-[8px] transition ${
                      active
                        ? "heritage-accent-pill"
                        : "border border-black/10 bg-white/85 text-black hover:border-black/30"
                    }`}
                  >
                    <WeatherIcon mode={item.id} size={14} />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 border-t border-black/[0.08] pt-2.5">
            <p className="text-[11px] font-semibold text-[#475569]">Colourful backdrop</p>
            <div className="mt-1.5 grid grid-cols-2 gap-1.5">
              {PALETTE_OPTIONS.map((item) => {
                const active = palette === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setPalette(item.id);
                      if (effect !== "off") {
                        setEffect(item.suggestedEffect, true);
                      }
                    }}
                    className={`flex items-center gap-2 rounded-[8px] border px-2 py-1.5 text-left text-[11px] font-medium transition ${
                      active
                        ? "border-black bg-white text-black shadow-xs"
                        : "border-black/10 bg-white/75 text-black/80 hover:border-black/30"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-black/15"
                      style={{ backgroundImage: item.swatch }}
                    />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      ) : null}

      <div className="frosted-pill flex h-12 items-center gap-1 rounded-full px-1.5 shadow-sm">
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={`Weather (${currentOption.label}) and color theme`}
          title={`${currentOption.label} • ${currentPalette.label}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-black hover:bg-black/5"
        >
          <span
            aria-hidden="true"
            className="h-3 w-3 shrink-0 rounded-full border border-black/15"
            style={{ backgroundImage: currentPalette.swatch }}
          />
          <WeatherIcon mode={effect} size={14} />
          <Palette size={12} className="text-black/55" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => setEffect(isPaused ? lastActiveEffect : "off")}
          aria-label={isPaused ? "Resume weather animation" : "Pause weather animation"}
          title={isPaused ? "Resume animation" : "Pause animation"}
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-white/80 text-black hover:bg-white"
        >
          {isPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}

export function AtmosphereQuickStrip() {
  const { effect, palette, setEffect, setPalette } = useAtmosphere();

  return (
    <div
      aria-label="Weather symbols and colour themes"
      className="colourful-card inline-flex max-w-full flex-wrap items-center gap-1 rounded-[12px] p-1.5"
    >
      {WEATHER_OPTIONS.map((item) => {
        const active = effect === item.id;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            aria-label={item.label}
            title={item.label}
            onClick={() => setEffect(item.id)}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] transition ${
              active
                ? "heritage-accent-pill shadow-xs"
                : "text-black/75 hover:bg-black/[0.06] hover:text-black"
            }`}
          >
            <WeatherIcon mode={item.id} size={15} />
          </button>
        );
      })}

      <span aria-hidden="true" className="mx-1 h-4 w-px shrink-0 bg-black/10" />

      <div className="flex shrink-0 items-center gap-1.5 pr-1">
        {PALETTE_OPTIONS.map((item) => {
          const active = palette === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-label={`Switch theme color to ${item.label}`}
              aria-pressed={active}
              title={item.label}
              onClick={() => {
                setPalette(item.id);
                if (effect !== "off") {
                  setEffect(item.suggestedEffect, true);
                }
              }}
              className={`h-5 w-5 rounded-full border transition ${
                active
                  ? "scale-110 border-black ring-2 ring-black/25"
                  : "border-black/20 hover:scale-105"
              }`}
              style={{ backgroundImage: item.swatch }}
            />
          );
        })}
      </div>
    </div>
  );
}
