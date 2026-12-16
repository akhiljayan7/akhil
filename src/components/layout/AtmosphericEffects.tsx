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
  ChevronsLeft,
  ChevronsRight,
  CloudRain,
  Flower2,
  Palette,
  Pause,
  Play,
  SlidersHorizontal,
  Snowflake,
  Sparkles,
  X,
} from "lucide-react";

export type WeatherEffectMode = "rain" | "snow" | "petals" | "fireflies" | "off";
export type ScenePaletteMode = "monsoon" | "terracotta" | "winter" | "festival";

interface AtmosphereState {
  effect: WeatherEffectMode;
  palette: ScenePaletteMode;
  setEffect: (effect: WeatherEffectMode) => void;
  setPalette: (palette: ScenePaletteMode) => void;
}

const STORAGE_KEY = "akhiltj_atmosphere_v1";

export const WEATHER_OPTIONS: ReadonlyArray<{
  id: WeatherEffectMode;
  label: string;
  shortLabel: string;
}> = [
  { id: "rain", label: "Monsoon Rain", shortLabel: "Rain" },
  { id: "snow", label: "Winter Snow", shortLabel: "Snow" },
  { id: "petals", label: "Blossoms & Leaves", shortLabel: "Leaves" },
  { id: "fireflies", label: "Festival Fireflies", shortLabel: "Fireflies" },
  { id: "off", label: "Off (Calm)", shortLabel: "Off" },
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
  setEffect: () => {},
  setPalette: () => {},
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

function WeatherIcon({ mode, size = 14 }: { mode: WeatherEffectMode; size?: number }) {
  switch (mode) {
    case "rain":
      return <CloudRain size={size} aria-hidden="true" />;
    case "snow":
      return <Snowflake size={size} aria-hidden="true" />;
    case "petals":
      return <Flower2 size={size} aria-hidden="true" />;
    case "fireflies":
      return <Sparkles size={size} aria-hidden="true" />;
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
  const [hydrated, setHydrated] = useState(false);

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
  }, [defaultEffect, defaultPalette]);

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
    (next: WeatherEffectMode) => {
      setEffectState(next);
      if (next !== "off") {
        setLastActiveEffect(next);
      }
      persistUserChoice(next, palette);
    },
    [palette, persistUserChoice]
  );

  const setPalette = useCallback(
    (next: ScenePaletteMode) => {
      setPaletteState(next);
      persistUserChoice(effect, next);
    },
    [effect, persistUserChoice]
  );

  const value = useMemo(
    () => ({ effect, palette, setEffect, setPalette }),
    [effect, palette, setEffect, setPalette]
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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const scaleCount = (desktopCount: number) =>
      width < 640 ? Math.max(24, Math.round(desktopCount * 0.55)) : desktopCount;

    const drops: DropParticle[] =
      effect === "rain"
        ? Array.from({ length: scaleCount(105) }, () => ({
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
        ? Array.from({ length: scaleCount(88) }, () => ({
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
        ? Array.from({ length: scaleCount(42) }, (_, i) => ({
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
    const fireflies: FireflyParticle[] =
      effect === "fireflies"
        ? Array.from({ length: scaleCount(44) }, (_, i) => ({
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

        for (const drop of drops) {
          drop.x += drop.wind * dt;
          drop.y += drop.speed * dt;

          const angleScale = drop.len / drop.speed;
          ctx.strokeStyle = `rgba(${baseColor}, ${drop.alpha})`;
          ctx.lineWidth = drop.width;
          ctx.beginPath();
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x + drop.wind * angleScale, drop.y + drop.len);
          ctx.stroke();

          if (drop.y > height - 18 && Math.random() < 0.09 && ripples.length < 24) {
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

          ctx.fillStyle = isDarkTheme
            ? `rgba(255, 255, 255, ${f.alpha})`
            : `rgba(255, 255, 255, ${Math.min(1, f.alpha + 0.12)})`;
          ctx.strokeStyle = isDarkTheme
            ? `rgba(147, 197, 253, ${f.alpha * 0.35})`
            : `rgba(59, 130, 246, ${f.alpha * 0.4})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      } else if (effect === "petals") {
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
          ctx.globalAlpha = 0.72;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else if (effect === "fireflies") {
        for (const fly of fireflies) {
          fly.x += (fly.vx + Math.sin(totalTime * 0.9 + fly.pulsePhase) * 14) * dt;
          fly.y += fly.vy * dt;

          if (fly.y < -20) {
            fly.y = height + 16;
            fly.x = Math.random() * width;
          }
          if (fly.x > width + 20) fly.x = -16;
          if (fly.x < -20) fly.x = width + 16;

          const glow = 0.28 + 0.65 * (0.5 + 0.5 * Math.sin(totalTime * fly.pulseSpeed + fly.pulsePhase));
          ctx.save();
          ctx.globalAlpha = glow;
          const gradient = ctx.createRadialGradient(
            fly.x,
            fly.y,
            0,
            fly.x,
            fly.y,
            fly.radius * 4.2
          );
          gradient.addColorStop(0, fly.color);
          gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(fly.x, fly.y, fly.radius * 4.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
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
  setEffect: (effect: WeatherEffectMode) => void;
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
    <div className="no-print fixed bottom-5 left-[78px] z-40">
      {open ? (
        <section
          aria-label="Scene colors and weather animations"
          className="frosted-pill absolute bottom-14 left-0 w-[min(84vw,300px)] rounded-[14px] p-3.5 shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-black/[0.08] pb-2">
            <p className="text-xs font-bold tracking-[-0.01em] text-black">
              Scene &amp; Weather Effects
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
            <p className="text-[11px] font-semibold text-[#475569]">Animation</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {WEATHER_OPTIONS.map((item) => {
                const active = effect === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setEffect(item.id)}
                    className={`inline-flex items-center gap-1 rounded-[8px] px-2.5 py-1.5 text-[11px] font-semibold transition ${
                      active
                        ? "heritage-accent-pill"
                        : "border border-black/10 bg-white/85 text-black hover:border-black/30"
                    }`}
                  >
                    <WeatherIcon mode={item.id} size={12} />
                    <span>{item.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-3 border-t border-black/[0.08] pt-2.5">
            <p className="text-[11px] font-semibold text-[#475569]">Colourful Backdrop</p>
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
                        setEffect(item.suggestedEffect);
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
          aria-label="Choose scene color palette and weather animation"
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-semibold text-black hover:bg-black/5"
        >
          <span
            aria-hidden="true"
            className="h-3 w-3 shrink-0 rounded-full border border-black/15"
            style={{ backgroundImage: currentPalette.swatch }}
          />
          <WeatherIcon mode={effect} size={13} />
          <span>{currentOption.shortLabel}</span>
          <Palette size={12} className="hidden text-black/50 sm:inline" aria-hidden="true" />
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
  const [expanded, setExpanded] = useState(false);

  const currentOption =
    WEATHER_OPTIONS.find((item) => item.id === effect) ?? {
      id: "rain" as const,
      label: "Monsoon Rain",
      shortLabel: "Rain",
    };
  const currentPalette =
    PALETTE_OPTIONS.find((item) => item.id === palette) ?? {
      id: "monsoon" as const,
      label: "Monsoon Emerald",
      swatch: "linear-gradient(135deg, #0d9488, #f59e0b)",
      suggestedEffect: "rain" as const,
    };

  return (
    <div
      aria-label="Slide to enlarge or shorten scene mood and weather switcher"
      className="colourful-card inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-[14px] p-1.5 transition-all duration-300"
    >
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        className="inline-flex items-center gap-1.5 rounded-[9px] bg-black/[0.04] px-3 py-1.5 text-xs font-semibold text-black transition hover:bg-black/[0.08]"
      >
        <SlidersHorizontal size={13} aria-hidden="true" />
        <WeatherIcon mode={effect} size={13} />
        <span>{currentOption.shortLabel}</span>
        <span
          aria-hidden="true"
          className="h-3.5 w-3.5 rounded-full border border-black/20"
          style={{ backgroundImage: currentPalette.swatch }}
        />
        {expanded ? (
          <ChevronsLeft size={14} className="text-black/60" aria-hidden="true" />
        ) : (
          <ChevronsRight size={14} className="text-black/60" aria-hidden="true" />
        )}
      </button>

      <div
        className={`flex flex-wrap items-center justify-center gap-1.5 overflow-hidden transition-all duration-300 ease-out ${
          expanded ? "max-w-[720px] opacity-100" : "max-w-0 opacity-0"
        }`}
        aria-hidden={!expanded}
      >
        {WEATHER_OPTIONS.map((item) => {
          const active = effect === item.id;
          return (
            <button
              key={item.id}
              type="button"
              tabIndex={expanded ? 0 : -1}
              aria-pressed={active}
              onClick={() => setEffect(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-[8px] px-2.5 py-1.5 text-xs font-semibold transition ${
                active
                  ? "heritage-accent-pill"
                  : "text-black/75 hover:bg-black/[0.05] hover:text-black"
              }`}
            >
              <WeatherIcon mode={item.id} size={13} />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}

        <span aria-hidden="true" className="mx-1 h-4 w-px bg-black/10" />

        <div className="flex items-center gap-1.5 pr-1">
          {PALETTE_OPTIONS.map((item) => {
            const active = palette === item.id;
            return (
              <button
                key={item.id}
                type="button"
                tabIndex={expanded ? 0 : -1}
                aria-label={`Switch theme color to ${item.label}`}
                aria-pressed={active}
                title={item.label}
                onClick={() => {
                  setPalette(item.id);
                  if (effect !== "off") {
                    setEffect(item.suggestedEffect);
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
    </div>
  );
}
