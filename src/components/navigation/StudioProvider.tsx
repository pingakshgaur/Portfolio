"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { flushSync } from "react-dom";
import { MotionConfig } from "framer-motion";

const CommandPaletteModal = dynamic(
  () => import("@/components/navigation/CommandPaletteModal"),
  { ssr: false }
);

export type MonoTheme = "dark" | "light";

interface StudioUIContextValue {
  commandOpen: boolean;
  setCommandOpen: (open: boolean) => void;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: (open: boolean) => void;
  mobileSearchOpen: boolean;
  setMobileSearchOpen: (open: boolean) => void;
  mobileSearchQuery: string;
  setMobileSearchQuery: (q: string) => void;
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  particlesEnabled: boolean;
  toggleParticles: () => void;
  theme: MonoTheme;
  toggleTheme: (e?: React.MouseEvent | { clientX?: number; clientY?: number }) => void;
}

const StudioUIContext = createContext<StudioUIContextValue>({
  commandOpen: false,
  setCommandOpen: () => {},
  mobileDrawerOpen: false,
  setMobileDrawerOpen: () => {},
  mobileSearchOpen: false,
  setMobileSearchOpen: () => {},
  mobileSearchQuery: "",
  setMobileSearchQuery: () => {},
  recentSearches: [],
  addRecentSearch: () => {},
  clearRecentSearches: () => {},
  particlesEnabled: true,
  toggleParticles: () => {},
  theme: "dark",
  toggleTheme: () => {},
});

export function useStudioUI() {
  return useContext(StudioUIContext);
}

export function StudioProvider({ children }: { children: React.ReactNode }) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [particlesEnabled, setParticlesEnabled] = useState(true);
  const [theme, setTheme] = useState<MonoTheme>("dark");
  const themeRef = useRef<MonoTheme>("dark");

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    try {
      const savedHistory = localStorage.getItem("pg-portfolio-recent-searches");
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        if (Array.isArray(parsed)) {
          setRecentSearches(parsed.filter((s): s is string => typeof s === "string").slice(0, 8));
        }
      }
    } catch {}
  }, []);

  const addRecentSearch = useCallback((rawTerm: string) => {
    const clean = rawTerm.trim();
    if (clean.length < 2) return;
    setRecentSearches((prev) => {
      const next = [clean, ...prev.filter((t) => t.toLowerCase() !== clean.toLowerCase())].slice(
        0,
        8
      );
      try {
        localStorage.setItem("pg-portfolio-recent-searches", JSON.stringify(next));
      } catch {}
      return next;
    });
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    try {
      localStorage.removeItem("pg-portfolio-recent-searches");
    } catch {}
  }, []);

  const toggleTheme = useCallback(
    (e?: React.MouseEvent | { clientX?: number; clientY?: number }) => {
      const next: MonoTheme = themeRef.current === "dark" ? "light" : "dark";
      const applyTheme = () => {
        try {
          localStorage.setItem("pg-portfolio-theme", next);
        } catch {}
        document.documentElement.classList.toggle("light-theme", next === "light");
        themeRef.current = next;
        flushSync(() => {
          setTheme(next);
        });
      };

      const prefersReducedMotion =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      // Weak phones: instant theme swap (full-page snapshot + clip-path wave and global color
      // transitions are both very expensive on budget GPUs)
      if (document.documentElement.classList.contains("perf-lite")) {
        applyTheme();
        return;
      }

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (typeof docWithVT.startViewTransition === "function" && !prefersReducedMotion) {
        // Expand radial theme wave from exact click coordinates (or top-right fallback)
        const x =
          typeof e?.clientX === "number" && e.clientX > 0 ? e.clientX : window.innerWidth - 36;
        const y = typeof e?.clientY === "number" && e.clientY > 0 ? e.clientY : 36;
        const maxRadius = Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        );

        const transition = docWithVT.startViewTransition(() => {
          applyTheme();
        });

        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 520,
                easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                pseudoElement: "::view-transition-new(root)",
              }
            );
          })
          .catch(() => {});
        return;
      }

      // Graceful crossfade fallback for browsers without View Transitions API
      document.documentElement.classList.add("theme-transitioning");
      applyTheme();
      window.setTimeout(() => {
        document.documentElement.classList.remove("theme-transitioning");
      }, 420);
    },
    []
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem("pg-portfolio-theme");
      if (saved === "light" || saved === "dark") {
        themeRef.current = saved;
        setTheme(saved);
      }
    } catch {}
  }, []);

  const toggleParticles = useCallback(() => {
    setParticlesEnabled((prev) => !prev);
  }, []);

  // Runtime scroll frame-rate probe (phones only): measures real frame pacing while the user
  // actually scrolls. If the device can't hold ~45fps, permanently switch it to GPU-light
  // perf-lite mode (persisted per device) so every later scroll stays smooth.
  useEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains("perf-lite")) return;
    if (!window.matchMedia("(max-width: 1023px)").matches) return;

    const SAMPLE_MS = 2000;
    let rafId = 0;
    let running = false;
    let last = 0;
    let lastScrollAt = 0;
    let sampledMs = 0;
    let frames = 0;
    let slowFrames = 0;
    let done = false;

    const finish = () => {
      done = true;
      window.removeEventListener("scroll", onScroll);
      const avgFrame = frames > 0 ? sampledMs / frames : 0;
      if (frames > 20 && (avgFrame > 22 || slowFrames / frames > 0.2)) {
        root.classList.add("perf-lite");
        try {
          localStorage.setItem("pg-perf-tier", "lite");
        } catch {}
      }
    };

    const tick = (now: number) => {
      if (done) return;
      if (last) {
        const delta = now - last;
        // Ignore huge gaps (tab switches / backgrounding)
        if (delta < 250) {
          sampledMs += delta;
          frames += 1;
          if (delta > 34) slowFrames += 1;
        }
      }
      last = now;

      if (sampledMs >= SAMPLE_MS) {
        running = false;
        finish();
        return;
      }
      if (now - lastScrollAt > 160) {
        running = false;
        last = 0;
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      lastScrollAt = performance.now();
      if (!running && !done) {
        running = true;
        last = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      done = true;
      window.removeEventListener("scroll", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("light-theme", theme === "light");
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((open) => !open);
      }
      if (e.key === "Escape") {
        setCommandOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Lock background page scroll while Search / Command Palette is open
  useEffect(() => {
    if (!commandOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [commandOpen]);

  const contextValue = useMemo<StudioUIContextValue>(
    () => ({
      commandOpen,
      setCommandOpen,
      mobileDrawerOpen,
      setMobileDrawerOpen,
      mobileSearchOpen,
      setMobileSearchOpen,
      mobileSearchQuery,
      setMobileSearchQuery,
      recentSearches,
      addRecentSearch,
      clearRecentSearches,
      particlesEnabled,
      toggleParticles,
      theme,
      toggleTheme,
    }),
    [
      commandOpen,
      mobileDrawerOpen,
      mobileSearchOpen,
      mobileSearchQuery,
      recentSearches,
      addRecentSearch,
      clearRecentSearches,
      particlesEnabled,
      toggleParticles,
      theme,
      toggleTheme,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <StudioUIContext.Provider value={contextValue}>
        {children}

        {commandOpen && (
          <CommandPaletteModal
            theme={theme}
            particlesEnabled={particlesEnabled}
            onClose={() => setCommandOpen(false)}
            onToggleTheme={() => toggleTheme()}
            onToggleParticles={toggleParticles}
          />
        )}
      </StudioUIContext.Provider>
    </MotionConfig>
  );
}
