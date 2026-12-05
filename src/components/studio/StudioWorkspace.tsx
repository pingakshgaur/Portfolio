"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Command,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  Mic,
  Moon,
  MousePointerClick,
  RotateCcw,
  Sparkles,
  Sun,
} from "lucide-react";
import { LAB_ITEMS, PROFILE, PROJECTS, type LabItem } from "@/data/profile";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { GitHubMark } from "@/components/ui/BrandIcons";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

type SkillCategory = "all" | "ai" | "web" | "data";

const ALL_SKILLS: { name: string; group: Exclude<SkillCategory, "all"> }[] = [
  { name: "Agentic AI", group: "ai" },
  { name: "Vibe Coding", group: "ai" },
  { name: "Antigravity", group: "ai" },
  { name: "Claude", group: "ai" },
  { name: "Codex", group: "ai" },
  { name: "Perplexity", group: "ai" },
  { name: "Emergent", group: "ai" },
  { name: "ReactJS", group: "web" },
  { name: "Next.js", group: "web" },
  { name: "TypeScript", group: "web" },
  { name: "FastAPI", group: "web" },
  { name: "Django", group: "web" },
  { name: "Flask", group: "web" },
  { name: "Tailwind CSS", group: "web" },
  { name: "Python", group: "data" },
  { name: "Java", group: "data" },
  { name: "C", group: "data" },
  { name: "PostgreSQL", group: "data" },
  { name: "MySQL", group: "data" },
  { name: "Docker", group: "data" },
  { name: "Pandas & NumPy", group: "data" },
  { name: "Anaconda", group: "data" },
  { name: "Git & GitHub", group: "data" },
];

const LIQUID_SPRING = { type: "spring" as const, stiffness: 210, damping: 20, mass: 0.85 };

function LabLiquidTile({ item }: { item: LabItem }) {
  const [open, setOpen] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((prev) => !prev);
    }
  };

  return (
    <motion.div
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label={`${item.title} — click to inspect`}
      onClick={() => setOpen((prev) => !prev)}
      onKeyDown={handleKeyDown}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      style={{
        backgroundColor: "var(--lab-tile-bg)",
        boxShadow: open ? "var(--lab-tile-open-shadow)" : "var(--lab-tile-shadow)",
      }}
      className={cn(
        "group relative flex min-h-[268px] w-full cursor-pointer select-none flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-colors duration-200 focus:outline-none",
        open
          ? "border-[var(--border-glass-strong)]"
          : "border-[var(--border-glass)] hover:border-[var(--fg-primary)]"
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.div
            key="front"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex flex-1 flex-col justify-between gap-4"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
                <span
                  style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
                  className="rounded-full border border-[var(--border-glass)] px-2.5 py-0.5 text-[var(--fg-primary)]"
                >
                  {item.tag}
                </span>
                <span className="text-[var(--fg-subtle)]">{item.status}</span>
              </div>
              <h3 className="mt-3.5 font-display text-lg font-bold text-[var(--fg-primary)]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-muted)]">
                {item.summary}
              </p>
            </div>

            <div className="flex items-end justify-between gap-3 border-t border-[var(--border-glass)] pt-3 font-mono text-[11px]">
              <span className="leading-relaxed text-[var(--fg-muted)]">
                {item.tools.slice(0, 3).join(" · ")}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[var(--border-glass)] bg-[var(--surface-inset)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--fg-primary)] transition duration-200 group-hover:border-[var(--fg-primary)] hover:bg-[var(--accent-solid-bg)] hover:text-[var(--accent-solid-fg)]">
                <MousePointerClick className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110" />
                Click
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="flex flex-1 flex-col justify-between gap-4"
          >
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-primary)]">
                {item.backTitle}
              </p>
              <ul className="mt-3 space-y-2 text-[13px] text-[var(--fg-secondary)]">
                {item.backDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
                    <span className="leading-relaxed">{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-end justify-between gap-3 border-t border-[var(--border-glass)] pt-3 font-mono text-[11px]">
              <span className="leading-relaxed text-[var(--fg-muted)]">
                {item.tools.join(" · ")}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-glass)] bg-[var(--surface-inset)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--fg-primary)] transition duration-200 group-hover:border-[var(--fg-primary)] hover:bg-[var(--accent-solid-bg)] hover:text-[var(--accent-solid-fg)]">
                <RotateCcw className="h-3 w-3 transition-transform duration-300 group-hover:-rotate-180" />
                Back
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

const DESKTOP_SECTIONS = [
  { id: "manifesto", code: "00", label: "Overview" },
  { id: "projects", code: "01", label: "Projects" },
  { id: "lab", code: "02", label: "Lab" },
  { id: "stack", code: "03", label: "Stack" },
  { id: "journey", code: "04", label: "Journey" },
  { id: "contact", code: "05", label: "Contact" },
] as const;

export function StudioWorkspace() {
  const {
    setCommandOpen,
    theme,
    toggleTheme,
    particlesEnabled,
    toggleParticles,
  } = useStudioUI();
  const [activeSlug, setActiveSlug] = useState(PROJECTS[0].slug);
  const [mobilePillar, setMobilePillar] = useState<"who" | "what" | "aim">("who");
  const [projectSelectUnlocked, setProjectSelectUnlocked] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillCategory>("all");
  const [activeSection, setActiveSection] = useState<string>("manifesto");
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdOriginRef = useRef<{ x: number; y: number } | null>(null);

  const activeProject = PROJECTS.find((p) => p.slug === activeSlug) ?? PROJECTS[0];

  const clearProjectHoldTimer = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    holdOriginRef.current = null;
  };

  const handleProjectPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement | null;
    // Allow interactive controls (tabs, buttons, links) to work immediately
    if (target?.closest("button, a, [role='tab']")) return;
    if (projectSelectUnlocked) return;

    clearProjectHoldTimer();
    holdOriginRef.current = { x: e.clientX, y: e.clientY };
    holdTimerRef.current = setTimeout(() => {
      setProjectSelectUnlocked(true);
      holdTimerRef.current = null;
    }, 2000);
  };

  const handleProjectPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!holdOriginRef.current) return;
    const dx = Math.abs(e.clientX - holdOriginRef.current.x);
    const dy = Math.abs(e.clientY - holdOriginRef.current.y);
    // Cancel hold timer if user is scrolling/dragging
    if (dx > 10 || dy > 10) {
      clearProjectHoldTimer();
    }
  };

  useEffect(() => {
    const elements = DESKTOP_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.1, 0.35, 0.65] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    };
  }, []);

  function scrollToSection(id: string) {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.links.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PROFILE.links.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopied(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setCopied(false), 2200);
  }

  return (
    <main className="flex flex-col gap-5">
      {/* DESKTOP STICKY MICRO-INDEX BAR (1-click section jump + live scroll-spy + Cmd+K) */}
      <nav
        aria-label="Section quick navigation"
        className="liquid-glass sticky top-8 z-30 hidden items-center justify-between gap-3 rounded-2xl px-3 py-2 lg:flex"
      >
        <div className="flex items-center gap-1">
          {DESKTOP_SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => scrollToSection(sec.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-2.5 py-1.5 font-mono text-[11px] transition-all duration-200",
                  isActive
                    ? "bg-[var(--accent-solid-bg)] font-semibold text-[var(--accent-solid-fg)] shadow-sm"
                    : "text-[var(--fg-muted)] hover:bg-[var(--surface-inset-strong)] hover:text-[var(--fg-primary)]"
                )}
              >
                <span
                  style={
                    isActive
                      ? { backgroundColor: "var(--torch-blue)", boxShadow: "var(--torch-glow)" }
                      : undefined
                  }
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-opacity",
                    isActive ? "opacity-100" : "bg-[var(--fg-subtle)] opacity-40"
                  )}
                />
                <span>{sec.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            title="Open Command Palette (Ctrl/⌘ + K)"
            className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] px-2.5 font-mono text-[11px] text-[var(--fg-muted)] transition hover:border-[var(--fg-primary)] hover:text-[var(--fg-primary)]"
          >
            <Command className="h-3 w-3" />
            <span>K</span>
          </button>

          {/* Top Panel Right Edge: Background Particles beside Theme Switch */}
          <div className="flex items-center overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)]">
            <button
              type="button"
              onClick={toggleParticles}
              title={
                particlesEnabled
                  ? "Particles ON — Click to turn OFF"
                  : "Particles OFF — Click to turn ON"
              }
              aria-label={particlesEnabled ? "Turn particles off" : "Turn particles on"}
              aria-pressed={particlesEnabled}
              className="relative flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)]"
            >
              <Sparkles
                className={cn(
                  "h-3.5 w-3.5 transition-opacity duration-200",
                  !particlesEnabled && "opacity-40"
                )}
              />
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 m-auto h-4.5 w-4.5"
              >
                <motion.line
                  x1="19"
                  y1="5"
                  x2="5"
                  y2="19"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  initial={false}
                  animate={{
                    pathLength: particlesEnabled ? 0 : 1,
                    opacity: particlesEnabled ? 0 : 1,
                  }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </button>

            <div className="h-4 w-px bg-[var(--border-glass-strong)]" />

            <button
              type="button"
              onClick={toggleTheme}
              title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
              aria-label="Toggle Dark and Light theme"
              className="flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="flex items-center justify-center"
                >
                  {theme === "dark" ? (
                    <Sun className="h-3.5 w-3.5" />
                  ) : (
                    <Moon className="h-3.5 w-3.5" />
                  )}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </nav>

      {/* 00 // MONOCHROME FROSTED GLASS MANIFESTO
          Desktop: Wide 3-column editorial layout
          Mobile: Reimagined compact phone-native Home hero with interactive pillar switcher */}
      <LiquidGlassCard id="manifesto" variant="bright" className="scroll-mt-24 p-5 sm:p-8">
        {/* MOBILE-NATIVE HOME HERO (< lg) */}
        <div className="lg:hidden">
          {/* Top micro-header: Edition pill */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
              <span
                style={{
                  backgroundColor: "var(--torch-blue)",
                  boxShadow: "var(--torch-glow)",
                }}
                className="h-1.5 w-1.5 rounded-full"
              />
              PORTFOLIO // EDITION 2026
            </span>
          </div>

          {/* Punchy Mobile Display Headline */}
          <h2 className="mt-4 font-display text-[28px] leading-[1.05] font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-4xl">
            THINK SHARP.
            <br />
            BUILD{" "}
            <span className="underline decoration-[var(--border-glass-strong)] decoration-2 underline-offset-4">
              BOLD
            </span>
            .
            <br />
            LEAVE A MARK.
          </h2>

          <p className="mt-3 font-display text-sm font-bold uppercase tracking-tight text-[var(--fg-secondary)] sm:text-base">
            I TURN WILD IDEAS INTO WORKING SOFTWARE.
          </p>

          <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-subtle)]">
            PRESIDENCY UNIVERSITY · BCA DATA SCIENCE · 2028
          </p>

          {/* Interactive Mobile Pillar Slider (Same sculpted liquid-overshoot switcher animation as Project Deck!) */}
          <div className="mt-4 border-t border-[var(--border-glass)] pt-4">
            <div
              role="tablist"
              aria-label="About Pingaksh"
              className="project-switch-track relative grid w-full grid-cols-3 items-center rounded-full p-1"
            >
              {/* Pure CSS GPU-accelerated sliding thumb with liquid overshoot + sheen */}
              <span
                aria-hidden="true"
                style={{
                  transform:
                    mobilePillar === "who"
                      ? "translateX(0%)"
                      : mobilePillar === "what"
                        ? "translateX(100%)"
                        : "translateX(200%)",
                }}
                className="project-switch-thumb pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(33.333%-3px)] overflow-hidden rounded-full"
              >
                <motion.span
                  key={mobilePillar}
                  initial={{ x: "-120%", opacity: 0.45 }}
                  animate={{ x: "140%", opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-sky-300/45 to-transparent"
                />
              </span>

              {(
                [
                  ["who", "01 · Who"],
                  ["what", "02 · Build"],
                  ["aim", "03 · Aim"],
                ] as const
              ).map(([key, label]) => {
                const active = mobilePillar === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setMobilePillar(key)}
                    className={cn(
                      "relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full py-2 font-mono text-[10.5px] transition-colors duration-300 ease-in-out",
                      active
                        ? "font-semibold text-[var(--accent-solid-fg)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                    )}
                  >
                    <span
                      style={
                        active
                          ? {
                              backgroundColor: "var(--torch-blue)",
                              boxShadow: "var(--torch-glow)",
                            }
                          : undefined
                      }
                      className={cn(
                        "h-1.5 w-1.5 rounded-full transition-all duration-300 ease-in-out",
                        !active && "bg-[var(--fg-subtle)] opacity-45"
                      )}
                    />
                    <span className="whitespace-nowrap">{label}</span>
                  </button>
                );
              })}
            </div>

            <div
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className="mt-3 min-h-[92px] rounded-2xl border border-[var(--border-glass)] p-3.5"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={mobilePillar}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.16 }}
                  className="text-[13px] leading-relaxed text-[var(--fg-secondary)]"
                >
                  {PROFILE.intro[mobilePillar]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* DESKTOP EDITORIAL MANIFESTO (lg+) */}
        <div className="hidden lg:block">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
            <span>PORTFOLIO // EDITION 2026</span>
            <span>PRESIDENCY UNIVERSITY · BCA DATA SCIENCE · 2028</span>
          </div>

          <h2 className="mt-5 font-display text-3xl leading-[1.04] font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-5xl">
            THINK SHARP. BUILD{" "}
            <span className="underline decoration-[var(--border-glass-strong)] decoration-2 underline-offset-8">
              BOLD
            </span>
            .
            <br />
            LEAVE A MARK.
          </h2>

          <p className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-[var(--fg-secondary)] sm:text-2xl">
            I TURN WILD IDEAS INTO WORKING SOFTWARE.
          </p>

          <div className="mt-6 grid gap-5 border-t border-[var(--border-glass)] pt-6 md:grid-cols-3">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-primary)]">
                01 · Who I Am
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {PROFILE.intro.who}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-primary)]">
                02 · What I Build
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {PROFILE.intro.what}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-primary)]">
                03 · What I Aim
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {PROFILE.intro.aim}
              </p>
            </div>
          </div>
        </div>
      </LiquidGlassCard>

      {/* 01 // INTERACTIVE PROJECT SWITCHER DECK
          Immune to accidental taps/clicks; hold non-interactive text for 2+ seconds to unlock text selection */}
      <LiquidGlassCard id="projects" className="scroll-mt-24 p-5 sm:p-6">
        <div
          onPointerDown={handleProjectPointerDown}
          onPointerMove={handleProjectPointerMove}
          onPointerUp={clearProjectHoldTimer}
          onPointerCancel={clearProjectHoldTimer}
          onPointerLeave={clearProjectHoldTimer}
          style={{
            WebkitTouchCallout: projectSelectUnlocked ? "default" : "none",
          }}
          className={cn(projectSelectUnlocked ? "select-text" : "select-none")}
        >
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-glass)] pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                01 // Interactive Project Deck
              </p>
              {projectSelectUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    window.getSelection()?.removeAllRanges();
                    setProjectSelectUnlocked(false);
                  }}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-glass-strong)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--fg-primary)]"
                >
                  <span
                    style={{ backgroundColor: "var(--torch-blue)" }}
                    className="h-1.5 w-1.5 rounded-full"
                  />
                  Selection Unlocked · Tap to lock
                </button>
              )}
            </div>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)] sm:text-3xl">
              Projects Built End-to-End
            </h2>
          </div>

          {/* Tactile Sculpted Switcher (Pure CSS 0.32s ease-in-out glide) */}
          <div
            role="tablist"
            aria-label="Switch project"
            className="project-switch-track relative grid w-full grid-cols-2 items-center rounded-full p-1 sm:inline-grid sm:w-auto"
          >
            {/* Pure CSS GPU-accelerated sliding thumb with liquid overshoot + sheen */}
            <span
              aria-hidden="true"
              style={{
                transform: activeSlug === PROJECTS[1].slug ? "translateX(100%)" : "translateX(0%)",
              }}
              className="project-switch-thumb pointer-events-none absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] overflow-hidden rounded-full"
            >
              <motion.span
                key={activeSlug}
                initial={{ x: "-120%", opacity: 0.45 }}
                animate={{ x: "140%", opacity: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute inset-y-0 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-sky-300/45 to-transparent"
              />
            </span>

            {PROJECTS.map((proj, idx) => {
              const active = proj.slug === activeProject.slug;
              return (
                <button
                  key={proj.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSlug(proj.slug)}
                  className={cn(
                    "relative z-10 inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-2.5 py-2 font-mono text-[11px] transition-colors duration-300 ease-in-out sm:gap-2 sm:px-4 sm:text-xs",
                    active
                      ? "font-semibold text-[var(--accent-solid-fg)]"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                  )}
                >
                  <span
                    style={
                      active
                        ? {
                            backgroundColor: "var(--torch-blue)",
                            boxShadow: "var(--torch-glow)",
                          }
                        : undefined
                    }
                    className={cn(
                      "h-2 w-2 rounded-full transition-all duration-300 ease-in-out",
                      !active && "bg-[var(--fg-subtle)] opacity-45"
                    )}
                  />
                  <span className="whitespace-nowrap">
                    0{idx + 1} · {proj.slug === "scai-assistant" ? "SCAI Assistant" : proj.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.slug}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            className="mt-5 grid gap-5 lg:grid-cols-12"
          >
            <div className="lg:col-span-8">
              <h3 className="font-display text-2xl font-extrabold text-[var(--fg-primary)] sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
                {activeProject.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {activeProject.summary}
              </p>

              <ul className="mt-3.5 space-y-1.5 text-sm text-[var(--fg-muted)]">
                {activeProject.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
                    <span className="leading-relaxed">{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Compact Visual Proof Strip */}
              <div
                style={{ backgroundColor: "var(--lab-tile-bg)" }}
                className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--border-glass)] px-3.5 py-2.5 font-mono text-[11px]"
              >
                {activeProject.slug === "tatvax" ? (
                  <>
                    <span className="inline-flex items-center gap-2 text-[var(--fg-primary)]">
                      <Globe className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                      <span>हिन्दी · ಕನ್ನಡ · தமிழ் · اردو + 12 more</span>
                    </span>
                    <span className="text-[var(--fg-muted)]">
                      703 KB → 268 KB PWA · Offline BM25 Ready
                    </span>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-2 text-[var(--fg-primary)]">
                      <Mic className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                      <span>&gt; &quot;Open VS Code and play focus playlist&quot;</span>
                    </span>
                    <span className="text-[var(--fg-muted)]">
                      Offline pyttsx3 · Deterministic OS Guardrails
                    </span>
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-inset)] p-4 backdrop-blur-md lg:col-span-4">
              <div className="space-y-2.5">
                {activeProject.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="flex items-baseline justify-between border-b border-[var(--border-glass)] pb-2 font-mono text-xs"
                  >
                    <span className="text-[var(--fg-subtle)]">{m.label}</span>
                    <strong className="text-[var(--fg-primary)]">{m.value}</strong>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {activeProject.stack.map((tech) => (
                  <span
                    key={tech}
                    style={{ backgroundColor: "var(--lab-tile-bg)" }}
                    className="rounded-lg border border-[var(--border-glass)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--fg-secondary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-col gap-3">
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: "var(--preview-btn-bg)",
                      color: "var(--preview-btn-fg)",
                    }}
                    className="btn-3d-raised flex items-center justify-start gap-2.5 rounded-xl border border-black/15 px-4 py-2.5 text-left font-mono text-xs font-semibold hover:brightness-105"
                  >
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    <span>Live Preview</span>
                  </a>
                ) : (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-3d-raised flex items-center justify-start gap-2.5 rounded-xl border border-white/25 bg-[#0d1117] px-4 py-2.5 text-left font-mono text-xs font-semibold text-white hover:border-white/50 hover:bg-[#161b22]"
                  >
                    <GitHubMark className="h-3.5 w-3.5 shrink-0" />
                    <span>GitHub Repository</span>
                  </a>
                )}

                <Link
                  href={`/work/${activeProject.slug}`}
                  className="btn-3d-raised relative z-20 flex items-center justify-start gap-2.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--accent-solid-bg)] px-4 py-2.5 text-left font-mono text-xs font-semibold text-[var(--accent-solid-fg)]"
                >
                  <Layers className="h-3.5 w-3.5 shrink-0" />
                  <span>Architecture &amp; Details</span>
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
        </div>
      </LiquidGlassCard>

      {/* ROW 3 // ASYMMETRIC BENTO SPLIT: 02 AI LAB (7 cols) + 03 STACK CONSOLE (5 cols) */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* 02 // AI & AUTOMATION LAB */}
        <LiquidGlassCard id="lab" className="scroll-mt-24 p-5 sm:p-6 xl:col-span-7">
          <div className="border-b border-[var(--border-glass)] pb-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
              02 // AI &amp; Automation Lab
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
              Experiments, Hackathons &amp; Agents
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[var(--fg-muted)]">
              Press any tile to inspect workflows, hackathon wins, and personal agents.
            </p>
          </div>

          <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
            {LAB_ITEMS.map((item) => (
              <LabLiquidTile key={item.id} item={item} />
            ))}
          </div>
        </LiquidGlassCard>

        {/* 03 // FILTERABLE STACK CONSOLE */}
        <LiquidGlassCard
          id="stack"
          className="flex scroll-mt-24 flex-col justify-between p-5 sm:p-6 xl:col-span-5"
        >
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-glass)] pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                  03 // Capabilities &amp; Stack
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
                  Filter by Domain
                </h2>
              </div>
              <span
                style={{ backgroundColor: "var(--lab-tile-bg)" }}
                className="shrink-0 rounded-lg border border-[var(--border-glass)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--fg-muted)]"
              >
                {ALL_SKILLS.length} tools
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(
                [
                  ["all", "All"],
                  ["ai", "AI & Agents"],
                  ["web", "Full-Stack"],
                  ["data", "Data & DevOps"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSkillFilter(id)}
                  style={{
                    backgroundColor:
                      skillFilter === id ? "var(--lab-tile-bg)" : "var(--lab-tile-open-bg)",
                  }}
                  className={cn(
                    "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10.5px] transition",
                    skillFilter === id
                      ? "border-[var(--fg-primary)] font-semibold text-[var(--fg-primary)] shadow-sm"
                      : "border-[var(--border-glass)] text-[var(--fg-muted)] hover:border-[var(--border-glass-strong)] hover:text-[var(--fg-primary)]"
                  )}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {ALL_SKILLS.map((skill) => {
                const highlighted = skillFilter !== "all" && skill.group === skillFilter;
                const dimmed = skillFilter !== "all" && skill.group !== skillFilter;
                return (
                  <span
                    key={skill.name}
                    style={{
                      backgroundColor: dimmed ? "var(--lab-tile-open-bg)" : "var(--lab-tile-bg)",
                    }}
                    className={cn(
                      "rounded-xl border px-2.5 py-1.5 font-mono text-[11.5px] transition-all duration-200",
                      highlighted
                        ? "border-[var(--fg-primary)] font-semibold text-[var(--fg-primary)] shadow-sm"
                        : dimmed
                          ? "scale-95 border-[var(--border-glass)] text-[var(--fg-subtle)]"
                          : "border-[var(--border-glass)] text-[var(--fg-secondary)]"
                    )}
                  >
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-[var(--border-glass)] pt-3 font-mono text-[10.5px] text-[var(--fg-subtle)]">
            <span>Full logo matrix on Resume</span>
            <Link
              href="/resume"
              className="text-[var(--fg-primary)] underline decoration-[var(--border-glass-strong)] underline-offset-4 transition hover:opacity-80"
            >
              View Resume →
            </Link>
          </div>
        </LiquidGlassCard>
      </div>

      {/* ROW 4 // ASYMMETRIC BENTO SPLIT: 04 EXPERIENCE (7 cols) + EDUCATION (5 cols) */}
      <div id="journey" className="grid scroll-mt-24 grid-cols-1 gap-5 xl:grid-cols-12">
        <LiquidGlassCard className="p-5 sm:p-6 xl:col-span-7">
          <div className="border-b border-[var(--border-glass)] pb-4">
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
              04 // Experience
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
              Where I&apos;ve Contributed
            </h2>
          </div>

          <div className="mt-4 space-y-3.5">
            {PROFILE.experience.map((exp) => (
              <div
                key={exp.company}
                style={{ backgroundColor: "var(--lab-tile-bg)" }}
                className="rounded-2xl border border-[var(--border-glass)] p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--fg-primary)] sm:text-lg">
                      {exp.role} — {exp.company}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--fg-muted)]">{exp.location}</p>
                  </div>
                  <span
                    style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
                    className="rounded-lg border border-[var(--border-glass)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                  >
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2 text-[13.5px] text-[var(--fg-secondary)]">
                  {exp.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
                      <span className="leading-relaxed">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </LiquidGlassCard>

        <LiquidGlassCard className="flex flex-col justify-between p-5 sm:p-6 xl:col-span-5">
          <div>
            <div className="border-b border-[var(--border-glass)] pb-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
                Education
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
                Academic Track
              </h2>
            </div>

            <div className="mt-4 space-y-3">
              {PROFILE.education.map((edu, idx) => (
                <div
                  key={edu.degree}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="rounded-2xl border border-[var(--border-glass)] p-3.5 transition hover:border-[var(--border-glass-strong)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] text-[var(--fg-muted)]">
                      {edu.period}
                    </span>
                    {idx === 0 && (
                      <span
                        style={{
                          backgroundColor: "var(--torch-blue)",
                          boxShadow: "var(--torch-glow)",
                        }}
                        className="h-1.5 w-1.5 rounded-full"
                        title="Current Degree"
                      />
                    )}
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[var(--fg-primary)]">
                    {edu.degree}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--fg-muted)]">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </LiquidGlassCard>
      </div>

      {/* 05 // DIRECT LINE FOOTER */}
      <LiquidGlassCard id="contact" className="scroll-mt-24 p-5 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
              05 // Let&apos;s Build
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
              Hiring for AI, Product, or Software roles?
            </h2>
          </div>

          {/* Code-editor style email copy button */}
          <button
            type="button"
            onClick={copyEmail}
            aria-label="Copy email address pingakshgaur@gmail.com"
            style={{ boxShadow: "var(--shadow-elevated)" }}
            className="group inline-flex w-full max-w-sm items-stretch overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] text-left transition hover:border-[var(--fg-primary)] focus:outline-none sm:w-auto"
          >
            <div className="relative flex min-w-[240px] flex-1 items-center overflow-hidden px-4 py-3">
              <AnimatePresence mode="wait" initial={false}>
                {!copied ? (
                  <motion.span
                    key="email"
                    initial={{ opacity: 0, y: -12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    style={{ fontFamily: 'Consolas, var(--font-ibm-plex-mono), monospace' }}
                    className="block truncate text-sm tracking-tight text-[var(--fg-primary)]"
                  >
                    {PROFILE.links.email}
                  </motion.span>
                ) : (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    style={{ fontFamily: 'Consolas, var(--font-ibm-plex-mono), monospace' }}
                    className="block text-sm font-semibold tracking-tight text-[var(--fg-primary)]"
                  >
                    Copied!
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            <div className="flex items-center justify-center border-l border-[var(--border-glass-strong)] bg-[var(--surface-inset)] px-3.5 text-[var(--fg-muted)] transition group-hover:bg-[var(--accent-solid-bg)] group-hover:text-[var(--accent-solid-fg)]">
              {!copied ? <Copy className="h-4 w-4" /> : <Check className="h-4 w-4" />}
            </div>
          </button>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-5 font-mono text-xs text-[var(--fg-subtle)]">
          <p>© 2026 Pingaksh Gaur · Made with Love &lt;3</p>
          <button
            type="button"
            onClick={() => setCommandOpen(true)}
            style={{ backgroundColor: "var(--lab-tile-bg)" }}
            className="hidden cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-glass)] px-2.5 py-1 text-[11px] text-[var(--fg-muted)] transition hover:border-[var(--border-glass-strong)] hover:text-[var(--fg-primary)] lg:inline-flex"
          >
            <Command className="h-3 w-3" />
            <span>K · Quick Jump</span>
          </button>
        </div>
      </LiquidGlassCard>
    </main>
  );
}
