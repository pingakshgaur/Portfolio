"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  Mic,
  MousePointerClick,
  Pointer,
  RotateCcw,
  Shield,
} from "lucide-react";
import { LAB_ITEMS, PROFILE, PROJECTS, type LabItem } from "@/data/profile";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { GitHubMark } from "@/components/ui/BrandIcons";
import { DesktopFloatingBar } from "@/components/navigation/DesktopFloatingBar";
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

const LabLiquidTile = React.memo(function LabLiquidTile({ item }: { item: LabItem }) {
  const [open, setOpen] = useState(false);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((prev) => !prev);
    }
  };

  return (
    /* Unified Fixed-Height Crisp Flip Card (Mobile: Tap · Desktop: Click — Zero Resting 3D-Layer Blur) */
    <div
      role="button"
      tabIndex={0}
      aria-pressed={open}
      aria-label={`${item.title} — click to flip`}
      onClick={() => setOpen((prev) => !prev)}
      onKeyDown={handleKeyDown}
      className="group relative h-[282px] w-full cursor-pointer select-none focus:outline-none lg:h-[252px]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {!open ? (
          <motion.div
            key="front"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              backgroundColor: "var(--lab-tile-bg)",
              boxShadow: "var(--lab-tile-shadow)",
            }}
            className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-glass-strong)] p-4 transition-colors duration-200 lg:p-5 lg:group-hover:border-[var(--fg-primary)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] lg:text-[10.5px]">
                <span
                  style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
                  className="rounded-full border border-[var(--border-glass-strong)] px-2.5 py-0.5 font-semibold text-[var(--fg-primary)]"
                >
                  {item.tag}
                </span>
                <span className="text-right font-medium text-[var(--fg-secondary)]">
                  {item.status}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-[17px] leading-snug font-bold text-[var(--fg-primary)] lg:mt-3 lg:text-[18px]">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[12.5px] leading-[1.48] text-[var(--fg-secondary)] lg:text-[13px] lg:leading-relaxed">
                {item.summary}
              </p>
            </div>

            <div className="flex items-start justify-between gap-2.5 border-t border-[var(--border-glass)] pt-2.5 font-mono text-[10px] lg:items-center lg:text-[10.5px]">
              <span className="pt-0.5 leading-snug text-[var(--fg-secondary)] lg:pt-0">
                {item.tools.slice(0, 3).join(" · ")}
              </span>
              {/* Mobile: Tap badge */}
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] px-2.5 py-1 text-[10.5px] font-semibold text-[var(--fg-primary)] lg:hidden">
                <Pointer className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                Tap
              </span>
              {/* Desktop: Click badge */}
              <span className="hidden shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] px-2.5 py-1 text-[10.5px] font-semibold text-[var(--fg-primary)] transition-colors duration-200 group-hover:border-[var(--fg-primary)] lg:inline-flex">
                <MousePointerClick className="h-3.5 w-3.5 text-[var(--torch-blue)] transition-transform duration-200 group-hover:scale-110" />
                Click
              </span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 90, opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            style={{
              backgroundColor: "var(--lab-tile-bg)",
              boxShadow: "var(--lab-tile-open-shadow)",
            }}
            className="flex h-full w-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-glass-strong)] p-4 transition-colors duration-200 lg:p-5 lg:group-hover:border-[var(--fg-primary)]"
          >
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--torch-blue)] lg:text-[10.5px]">
                {item.backTitle}
              </p>
              <ul className="mt-2 space-y-1.5 text-[11.5px] leading-[1.42] text-[var(--fg-primary)]/90 lg:mt-2.5 lg:space-y-1.5 lg:text-[12.5px] lg:leading-[1.45]">
                {item.backDetails.map((detail) => (
                  <li key={detail} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--torch-blue)]" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex items-start justify-between gap-2 border-t border-[var(--border-glass)] pt-2 font-mono text-[10px] lg:items-center lg:pt-2.5 lg:text-[10.5px]">
              <span className="pt-0.5 leading-snug text-[var(--fg-secondary)] lg:pt-0">
                {item.tools.join(" · ")}
              </span>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] px-2 py-0.5 text-[10px] font-semibold text-[var(--fg-primary)] transition-colors duration-200 lg:px-2.5 lg:py-1 lg:text-[10.5px] lg:group-hover:border-[var(--fg-primary)]">
                <RotateCcw className="h-3 w-3 transition-transform duration-300 lg:group-hover:-rotate-180" />
                Back
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

const MOBILE_PILLARS = [
  ["who", "WHO AM I"],
  ["what", "WHAT I BUILD"],
  ["aim", "WHERE I AIM"],
] as const;

const MOBILE_SKILL_DOMAINS = [
  ["all", "All"],
  ["ai", "AI"],
  ["web", "Stack"],
  ["data", "Data"],
] as const;

const TAB_SLIDE_SPRING = {
  type: "spring" as const,
  stiffness: 180,
  damping: 25,
  mass: 0.9,
};

const TAB_PANEL_VARIANTS = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 12,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -10,
  }),
};

/** Chrome-style inverted concave quarter-circle fillets (exact integer height + 0.0px seam alignment) */
function BrowserTabFillets({
  fill = "var(--lab-tile-bg)",
  showLeft = true,
  showRight = true,
}: {
  fill?: string;
  showLeft?: boolean;
  showRight?: boolean;
}) {
  return (
    <>
      {/* Left outward concave scoop */}
      {showLeft && (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          shapeRendering="geometricPrecision"
          className="pointer-events-none absolute -left-[11px] bottom-0 h-[12px] w-[12px]"
        >
          <path
            d="M 12 0 L 11.5 0 A 11.5 11.5 0 0 1 0 11.5 L 0 12 L 12 12 Z"
            fill={fill}
          />
          <path
            d="M 11.5 0 A 11.5 11.5 0 0 1 0 11.5"
            fill="none"
            stroke="var(--border-glass)"
            strokeWidth="1"
          />
        </svg>
      )}

      {/* Right outward concave scoop */}
      {showRight && (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          shapeRendering="geometricPrecision"
          className="pointer-events-none absolute -right-[11px] bottom-0 h-[12px] w-[12px]"
        >
          <path
            d="M 0 0 L 0.5 0 A 11.5 11.5 0 0 0 12 11.5 L 12 12 L 0 12 Z"
            fill={fill}
          />
          <path
            d="M 0.5 0 A 11.5 11.5 0 0 0 12 11.5"
            fill="none"
            stroke="var(--border-glass)"
            strokeWidth="1"
          />
        </svg>
      )}
    </>
  );
}

export function StudioWorkspace() {
  const {
    mobileSearchOpen,
    mobileSearchQuery,
    desktopSearchOpen,
    desktopSearchQuery,
  } = useStudioUI();
  const [activeSlug, setActiveSlug] = useState(PROJECTS[0].slug);
  const [projectDir, setProjectDir] = useState(1);
  const [mobilePillar, setMobilePillar] = useState<"who" | "what" | "aim">("who");
  const [pillarDir, setPillarDir] = useState(1);
  const [projectSelectUnlocked, setProjectSelectUnlocked] = useState(false);
  const [projectHolding, setProjectHolding] = useState(false);
  const [skillFilter, setSkillFilter] = useState<SkillCategory>("all");

  const mobilePillarIdx = MOBILE_PILLARS.findIndex(([k]) => k === mobilePillar);
  const activeProjectIdx = Math.max(
    0,
    PROJECTS.findIndex((p) => p.slug === activeSlug)
  );
  const skillFilterIdx = Math.max(
    0,
    MOBILE_SKILL_DOMAINS.findIndex(([id]) => id === skillFilter)
  );

  function selectMobilePillar(next: "who" | "what" | "aim") {
    if (next === mobilePillar) return;
    const nextIdx = MOBILE_PILLARS.findIndex(([k]) => k === next);
    setPillarDir(nextIdx > mobilePillarIdx ? 1 : -1);
    setMobilePillar(next);
  }

  function selectProjectSlug(nextSlug: string) {
    if (nextSlug === activeSlug) return;
    const nextIdx = PROJECTS.findIndex((p) => p.slug === nextSlug);
    setProjectDir(nextIdx > activeProjectIdx ? 1 : -1);
    setActiveSlug(nextSlug);
  }
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdHintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdOriginRef = useRef<{ x: number; y: number } | null>(null);
  const pillarSwipeRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const projectSwipeRef = useRef<{ x: number; y: number; time: number } | null>(null);

  const handlePillarTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length !== 1) return;
    const t = e.touches[0];
    pillarSwipeRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const handlePillarTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = pillarSwipeRef.current;
    pillarSwipeRef.current = null;
    if (!start || e.changedTouches.length === 0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dt = Date.now() - start.time;
    if (dt > 650 || Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.3) return;
    if (dx < 0 && mobilePillarIdx < MOBILE_PILLARS.length - 1) {
      selectMobilePillar(MOBILE_PILLARS[mobilePillarIdx + 1][0]);
    } else if (dx > 0 && mobilePillarIdx > 0) {
      selectMobilePillar(MOBILE_PILLARS[mobilePillarIdx - 1][0]);
    }
  };

  const handleProjectTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (projectSelectUnlocked || e.touches.length !== 1) return;
    const t = e.touches[0];
    projectSwipeRef.current = { x: t.clientX, y: t.clientY, time: Date.now() };
  };

  const handleProjectTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = projectSwipeRef.current;
    projectSwipeRef.current = null;
    if (projectSelectUnlocked || !start || e.changedTouches.length === 0) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    const dt = Date.now() - start.time;
    if (dt > 650 || Math.abs(dx) < 40 || Math.abs(dx) <= Math.abs(dy) * 1.3) return;
    if (dx < 0 && activeProjectIdx < PROJECTS.length - 1) {
      selectProjectSlug(PROJECTS[activeProjectIdx + 1].slug);
    } else if (dx > 0 && activeProjectIdx > 0) {
      selectProjectSlug(PROJECTS[activeProjectIdx - 1].slug);
    }
  };

  // Live foreground search filtering (unified across Mobile < lg and Desktop lg+)
  const activeQuery = mobileSearchOpen
    ? mobileSearchQuery
    : desktopSearchOpen
      ? desktopSearchQuery
      : "";
  const searchTerms = activeQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const isMobileFiltering = mobileSearchOpen && searchTerms.length > 0;
  const isDesktopFiltering = desktopSearchOpen && searchTerms.length > 0;
  const isFiltering = isMobileFiltering || isDesktopFiltering;

  const hideSection = (matched: boolean, desktopDisplay: "block" | "flex" | "grid" = "block") =>
    cn(
      isMobileFiltering &&
        !matched &&
        (desktopDisplay === "flex"
          ? "hidden lg:flex"
          : desktopDisplay === "grid"
            ? "hidden lg:grid"
            : "hidden lg:block"),
      isDesktopFiltering && !matched && "lg:hidden"
    );

  const matchesQuery = (text: string) => {
    if (!isFiltering) return true;
    const hay = text.toLowerCase();
    return searchTerms.every((t) => hay.includes(t));
  };

  const manifestoMatches = matchesQuery(
    `portfolio edition 2026 think sharp build bold leave a mark wild ideas working software presidency university bca data science 2028 who am i what i build where i aim ${PROFILE.intro.who} ${PROFILE.intro.what} ${PROFILE.intro.aim}`
  );
  const matchingProjects = PROJECTS.filter((p) =>
    matchesQuery(
      [
        p.title,
        p.subtitle,
        p.category,
        p.summary,
        ...p.highlights,
        ...p.stack,
        ...p.metrics.map((m) => `${m.label} ${m.value}`),
        ...p.architecture.map((a) => `${a.label} ${a.description} ${a.tech}`),
      ].join(" ")
    )
  );
  const projectsMatches = matchingProjects.length > 0;
  const matchingLabItems = LAB_ITEMS.filter((item) =>
    matchesQuery(
      [item.title, item.tag, item.status, item.summary, item.backTitle, ...item.backDetails, ...item.tools].join(" ")
    )
  );
  const labMatches = matchingLabItems.length > 0;
  const matchingSkills = ALL_SKILLS.filter((s) => matchesQuery(`${s.name} ${s.group} stack skills domain`));
  const stackMatches = matchingSkills.length > 0;
  const matchingExperience = PROFILE.experience.filter((exp) =>
    matchesQuery([exp.role, exp.company, exp.location, exp.period, ...exp.highlights, "experience internship"].join(" "))
  );
  const expMatches = matchingExperience.length > 0;
  const matchingEducation = PROFILE.education.filter((edu) =>
    matchesQuery(`${edu.degree} ${edu.institution} ${edu.period} education academic`)
  );
  const eduMatches = matchingEducation.length > 0;
  const contactMatches = matchesQuery(
    `contact hire hiring email ${PROFILE.links.email} let's build ai product software`
  );

  // Auto-switch active project if live search narrows to the other project
  useEffect(() => {
    if (isFiltering && matchingProjects.length === 1 && matchingProjects[0].slug !== activeSlug) {
      setActiveSlug(matchingProjects[0].slug);
    }
  }, [isFiltering, matchingProjects, activeSlug]);

  const activeProject = PROJECTS.find((p) => p.slug === activeSlug) ?? PROJECTS[0];

  const clearProjectHoldTimer = () => {
    if (holdTimerRef.current) {
      clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (holdHintTimerRef.current) {
      clearTimeout(holdHintTimerRef.current);
      holdHintTimerRef.current = null;
    }
    setProjectHolding(false);
    holdOriginRef.current = null;
  };

  const handleProjectPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Desktop mouse users can select text freely without a hold lock
    if (e.pointerType === "mouse") return;
    const target = e.target as HTMLElement | null;
    // Allow interactive controls (tabs, buttons, links) to work immediately
    if (target?.closest("button, a, [role='tab']")) return;
    if (projectSelectUnlocked) return;

    clearProjectHoldTimer();
    holdOriginRef.current = { x: e.clientX, y: e.clientY };
    holdHintTimerRef.current = setTimeout(() => {
      setProjectHolding(true);
    }, 350);
    holdTimerRef.current = setTimeout(() => {
      setProjectHolding(false);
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
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      if (holdHintTimerRef.current) clearTimeout(holdHintTimerRef.current);
    };
  }, []);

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
      {/* DESKTOP FLOATING TOP PANEL (Reusing mobile floating dock lens, inline search, effects & blue glass flash) */}
      <DesktopFloatingBar />

      {/* 00 // MONOCHROME FROSTED GLASS MANIFESTO
          Desktop: Wide 3-column frosted pillar card layout
          Mobile: Reimagined compact phone-native Home hero with Browser-Tab UI */}
      <LiquidGlassCard
        id="manifesto"
        variant="bright"
        className={cn(
          "scroll-mt-24 p-5 sm:p-8 lg:scroll-mt-28",
          hideSection(manifestoMatches)
        )}
      >
        {/* MOBILE-NATIVE HOME HERO (< lg) */}
        <div className="lg:hidden">
          {/* High-contrast top micro-header */}
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90">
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
            <span className="text-[var(--torch-blue)] underline decoration-[var(--border-glass-strong)] decoration-4 underline-offset-4">
              BOLD
            </span>
            .
            <br />
            LEAVE A MARK.
          </h2>

          <p className="mt-3 font-display text-sm font-bold uppercase tracking-tight text-[var(--fg-secondary)] sm:text-base">
            I TURN WILD IDEAS INTO WORKING SOFTWARE.
          </p>

          <p className="mt-2 font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/85">
            PRESIDENCY UNIVERSITY · BCA DATA SCIENCE · 2028
          </p>

          {/* Seamless Curved Browser-Tab Window (WHO AM I | WHAT I BUILD | WHERE I AIM — Tap or Swipe) */}
          <div
            onTouchStart={handlePillarTouchStart}
            onTouchEnd={handlePillarTouchEnd}
            onTouchCancel={() => {
              pillarSwipeRef.current = null;
            }}
            style={{ backgroundColor: "var(--tab-glass-tray)" }}
            className="mt-5 touch-pan-y overflow-hidden rounded-2xl border border-[var(--border-glass-strong)] backdrop-blur-[6px]"
          >
            <div
              role="tablist"
              aria-label="About Pingaksh"
              className="relative grid h-10 grid-cols-3"
            >
              {/* Single persistent GPU-gliding flush tab with outward concave base fillets */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: `${mobilePillarIdx * 100}%` }}
                transition={TAB_SLIDE_SPRING}
                style={{ backgroundColor: "var(--lab-tile-bg)" }}
                className="pointer-events-none absolute top-0 -bottom-px left-0 z-20 w-1/3 overflow-visible rounded-t-[15px] will-change-transform"
              >
                {/* Top glowing blue crown + inner side hairlines stopping cleanly at exact bottom-[12px] (0px overlap) */}
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 bottom-[12px] overflow-hidden rounded-t-[15px] border-[var(--border-glass)]",
                    mobilePillarIdx > 0 && "border-l",
                    mobilePillarIdx < MOBILE_PILLARS.length - 1 && "border-r"
                  )}
                >
                  <span
                    style={{
                      backgroundColor: "var(--torch-blue)",
                      boxShadow: "var(--torch-glow)",
                    }}
                    className="absolute inset-x-0 top-0 h-[2.5px]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-sky-400/20 via-sky-400/5 to-transparent" />
                </span>
                <BrowserTabFillets
                  showLeft={mobilePillarIdx > 0}
                  showRight={mobilePillarIdx < MOBILE_PILLARS.length - 1}
                />
              </motion.span>

              {MOBILE_PILLARS.map(([key, label]) => {
                const active = mobilePillar === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectMobilePillar(key)}
                    className={cn(
                      "relative z-30 flex h-10 cursor-pointer items-center justify-center font-mono text-[10px] leading-none tracking-normal transition-colors duration-300 ease-out focus:outline-none",
                      active
                        ? "font-bold text-[var(--fg-primary)]"
                        : "font-medium text-[var(--fg-secondary)] opacity-75 hover:opacity-100"
                    )}
                  >
                    <span className="relative z-10 whitespace-nowrap">{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Connected Tab Body (outer corners smoothly curve under inactive tabs) */}
            <div
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className={cn(
                "relative z-10 min-h-[108px] overflow-hidden border-t border-[var(--border-glass)] p-3.5 transition-[border-radius] duration-300 ease-out",
                mobilePillarIdx !== 0 ? "rounded-tl-2xl" : "rounded-tl-none",
                mobilePillarIdx !== MOBILE_PILLARS.length - 1 ? "rounded-tr-2xl" : "rounded-tr-none"
              )}
            >
              <AnimatePresence mode="wait" initial={false} custom={pillarDir}>
                <motion.p
                  key={mobilePillar}
                  custom={pillarDir}
                  variants={TAB_PANEL_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[13px] leading-relaxed text-[var(--fg-primary)]/90"
                >
                  {PROFILE.intro[mobilePillar]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* DESKTOP EDITORIAL MANIFESTO (lg+ — Torch-Blue BOLD + 3 Individual Frosted Pillar Cards) */}
        <div className="hidden lg:block">
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-widest text-[var(--fg-muted)]">
            <span className="inline-flex items-center gap-2 font-semibold text-[var(--fg-primary)]/90">
              <span
                style={{
                  backgroundColor: "var(--torch-blue)",
                  boxShadow: "var(--torch-glow)",
                }}
                className="h-1.5 w-1.5 rounded-full"
              />
              PORTFOLIO // EDITION 2026
            </span>
            <span>PRESIDENCY UNIVERSITY · BCA DATA SCIENCE · 2028</span>
          </div>

          <h2 className="mt-5 font-display text-3xl leading-[1.04] font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-5xl">
            THINK SHARP. BUILD{" "}
            <span className="text-[var(--torch-blue)] underline decoration-[var(--border-glass-strong)] decoration-4 underline-offset-8">
              BOLD
            </span>
            .
            <br />
            LEAVE A MARK.
          </h2>

          <p className="mt-4 font-display text-lg font-bold uppercase tracking-tight text-[var(--fg-secondary)] sm:text-2xl">
            I TURN WILD IDEAS INTO WORKING SOFTWARE.
          </p>

          <div className="mt-6 grid gap-4 border-t border-[var(--border-glass)] pt-6 md:grid-cols-3">
            <div className="flex flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-inset)] p-4 backdrop-blur-md">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]">
                01 · Who Am I
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {PROFILE.intro.who}
              </p>
            </div>
            <div className="flex flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-inset)] p-4 backdrop-blur-md">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]">
                02 · What I Build
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {PROFILE.intro.what}
              </p>
            </div>
            <div className="flex flex-col rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-inset)] p-4 backdrop-blur-md">
              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]">
                03 · Where I Aim
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--fg-secondary)]">
                {PROFILE.intro.aim}
              </p>
            </div>
          </div>
        </div>
      </LiquidGlassCard>

      {/* 01 // INTERACTIVE PROJECT SWITCHER DECK
          Desktop: Sculpted pill slider + balanced 8+4 layout (no bottom proof strip)
          Mobile: Browser-Tab UI matching WHO AM I / WHAT I BUILD / WHERE I AIM + High-contrast text + 2s hold unlock */}
      <LiquidGlassCard
        id="projects"
        className={cn(
          "scroll-mt-24 p-5 sm:p-6 lg:scroll-mt-28",
          hideSection(projectsMatches)
        )}
      >
        <div
          onPointerDown={handleProjectPointerDown}
          onPointerMove={handleProjectPointerMove}
          onPointerUp={clearProjectHoldTimer}
          onPointerCancel={clearProjectHoldTimer}
          onPointerLeave={clearProjectHoldTimer}
          style={{
            WebkitTouchCallout: projectSelectUnlocked ? "default" : "none",
          }}
          className={cn(projectSelectUnlocked ? "select-text" : "select-none lg:select-text")}
        >
        <div className="flex flex-wrap items-end justify-between gap-4 pb-4 lg:border-b lg:border-[var(--border-glass)]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90 lg:font-normal lg:text-[var(--fg-muted)]">
                01 // Interactive Project Deck
              </p>
              {projectHolding && !projectSelectUnlocked && (
                <span
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-glass-strong)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--fg-primary)] lg:hidden"
                >
                  <span
                    style={{ backgroundColor: "var(--torch-blue)" }}
                    className="h-1.5 w-1.5 animate-pulse rounded-full"
                  />
                  Hold to unlock text...
                </span>
              )}
              {projectSelectUnlocked && (
                <button
                  type="button"
                  onClick={() => {
                    window.getSelection()?.removeAllRanges();
                    setProjectSelectUnlocked(false);
                  }}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-glass-strong)] px-2 py-0.5 font-mono text-[9.5px] text-[var(--fg-primary)] lg:hidden"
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

          {/* DESKTOP (lg+): Tactile Sculpted Pill Switcher (3 projects) */}
          <div
            role="tablist"
            aria-label="Switch project"
            className="project-switch-track relative hidden grid-cols-3 items-center rounded-full p-1 lg:inline-grid"
          >
            {/* Pure CSS GPU-accelerated sliding thumb with liquid overshoot + sheen */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${activeProjectIdx * 100}%)`,
              }}
              className="project-switch-thumb pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/3)] overflow-hidden rounded-full"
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
                  onClick={() => selectProjectSlug(proj.slug)}
                  className={cn(
                    "relative z-10 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 font-mono text-xs transition-colors duration-300 ease-in-out",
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
                    0{idx + 1} · {proj.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MOBILE (< lg): 100% Opaque Curved Browser-Tab Window for Project Overview + 2 Slightly Transparent & Blurred Boxes Below (Tap or Swipe) */}
        <div
          onTouchStart={handleProjectTouchStart}
          onTouchEnd={handleProjectTouchEnd}
          onTouchCancel={() => {
            projectSwipeRef.current = null;
          }}
          className="touch-pan-y lg:hidden"
        >
          <div
            style={{ backgroundColor: "var(--tab-glass-tray)" }}
            className="overflow-hidden rounded-2xl border border-[var(--border-glass-strong)] backdrop-blur-[6px]"
          >
            {/* Flush Curved Browser-Tab Strip with outward concave base fillets */}
            <div
              role="tablist"
              aria-label="Switch project"
              className="relative grid h-10 grid-cols-3"
            >
              {/* Single persistent GPU-gliding opaque flush tab */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: `${activeProjectIdx * 100}%` }}
                transition={TAB_SLIDE_SPRING}
                style={{ backgroundColor: "var(--lab-tile-bg)" }}
                className="pointer-events-none absolute top-0 -bottom-px left-0 z-20 w-1/3 overflow-visible rounded-t-[15px] will-change-transform"
              >
                <span
                  className={cn(
                    "pointer-events-none absolute inset-x-0 top-0 bottom-[12px] overflow-hidden rounded-t-[15px] border-[var(--border-glass)]",
                    activeProjectIdx > 0 && "border-l",
                    activeProjectIdx < PROJECTS.length - 1 && "border-r"
                  )}
                >
                  <span
                    style={{
                      backgroundColor: "var(--torch-blue)",
                      boxShadow: "var(--torch-glow)",
                    }}
                    className="absolute inset-x-0 top-0 h-[2.5px]"
                  />
                  <span className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-sky-400/20 via-sky-400/5 to-transparent" />
                </span>
                <BrowserTabFillets
                  showLeft={activeProjectIdx > 0}
                  showRight={activeProjectIdx < PROJECTS.length - 1}
                />
              </motion.span>

              {PROJECTS.map((proj, idx) => {
                const active = proj.slug === activeProject.slug;
                return (
                  <button
                    key={proj.slug}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectProjectSlug(proj.slug)}
                    className={cn(
                      "relative z-30 flex h-10 cursor-pointer items-center justify-center gap-1.5 font-mono text-[10.5px] leading-none tracking-wide transition-colors duration-300 ease-out focus:outline-none",
                      active
                        ? "font-bold text-[var(--fg-primary)]"
                        : "font-medium text-[var(--fg-secondary)] opacity-75 hover:opacity-100"
                    )}
                  >
                    <span className="relative z-10 whitespace-nowrap">
                      0{idx + 1} · {proj.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* 100% Opaque Tab Body (Title, Subtitle, Summary, Highlights) */}
            <div
              style={{ backgroundColor: "var(--lab-tile-bg)" }}
              className={cn(
                "relative z-10 overflow-hidden border-t border-[var(--border-glass)] p-4 transition-[border-radius] duration-300 ease-out",
                activeProjectIdx !== 0 ? "rounded-tl-2xl" : "rounded-tl-none",
                activeProjectIdx !== PROJECTS.length - 1 ? "rounded-tr-2xl" : "rounded-tr-none"
              )}
            >
              <AnimatePresence mode="wait" initial={false} custom={projectDir}>
                <motion.div
                  key={activeProject.slug}
                  custom={projectDir}
                  variants={TAB_PANEL_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h3 className="font-display text-2xl font-extrabold text-[var(--fg-primary)] sm:text-3xl">
                    {activeProject.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[var(--fg-secondary)]">
                    {activeProject.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--fg-primary)]/95">
                    {activeProject.summary}
                  </p>

                  <ul className="mt-3.5 space-y-2 text-sm text-[var(--fg-primary)]/90">
                    {activeProject.highlights.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
                        <span className="leading-relaxed">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Slightly Transparent & Blurred Lower Boxes (Persistent frosted shells so backdrop-blur never flickers during transitions) */}
          <div className="mt-3.5 space-y-3.5">
            {/* Box 1: Compact Visual Proof Strip (Slightly Transparent & Blurred) */}
            <div
              style={{ backgroundColor: "var(--tab-glass-inset)" }}
              className="overflow-hidden rounded-2xl border border-[var(--border-glass-strong)]/60 px-3.5 py-2.5 font-mono text-[11px] backdrop-blur-[6px]"
            >
              <AnimatePresence mode="wait" initial={false} custom={projectDir}>
                <motion.div
                  key={`${activeProject.slug}-proof`}
                  custom={projectDir}
                  variants={TAB_PANEL_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center justify-between gap-2"
                >
                  {activeProject.slug === "tatvax" ? (
                    <>
                      <span className="inline-flex items-center gap-2 text-[var(--fg-primary)]">
                        <Globe className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                        <span>हिन्दी · ಕನ್ನಡ · தமிழ் · اردو + 12 more</span>
                      </span>
                      <span className="text-[var(--fg-secondary)]">
                        703 KB → 268 KB PWA · Offline BM25 Ready
                      </span>
                    </>
                  ) : activeProject.slug === "virpn" ? (
                    <>
                      <span className="inline-flex items-center gap-2 text-[var(--fg-primary)]">
                        <Shield className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                        <span>3-Hop Tor Onion · Guard → Middle → Exit</span>
                      </span>
                      <span className="text-[var(--fg-secondary)]">
                        Windows EXE + Android APK · $0 Local Engine
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="inline-flex items-center gap-2 text-[var(--fg-primary)]">
                        <Mic className="h-3.5 w-3.5 text-[var(--torch-blue)]" />
                        <span>&gt; &quot;Open VS Code and play focus playlist&quot;</span>
                      </span>
                      <span className="text-[var(--fg-secondary)]">
                        Offline pyttsx3 · Deterministic OS Guardrails
                      </span>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Box 2: Metrics, Solid Stack Pills & Action Buttons (Slightly Transparent & Blurred) */}
            <div
              style={{ backgroundColor: "var(--tab-glass-inset)" }}
              className="overflow-hidden rounded-2xl border border-[var(--border-glass-strong)]/60 p-4 backdrop-blur-[6px]"
            >
              <AnimatePresence mode="wait" initial={false} custom={projectDir}>
                <motion.div
                  key={`${activeProject.slug}-meta`}
                  custom={projectDir}
                  variants={TAB_PANEL_VARIANTS}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    {activeProject.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="flex items-baseline justify-between border-b border-[var(--border-glass)] pb-2 font-mono text-xs"
                      >
                        <span className="text-[var(--fg-secondary)]">{m.label}</span>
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
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* DESKTOP (lg+): Balanced 12-Col Project Layout (Persistent frosted metrics shell prevents backdrop-blur flicker) */}
        <div className="mt-5 hidden gap-5 lg:grid lg:grid-cols-12">
          <div className="flex flex-col justify-center overflow-hidden lg:col-span-8">
            <AnimatePresence mode="wait" initial={false} custom={projectDir}>
              <motion.div
                key={`${activeProject.slug}-info`}
                custom={projectDir}
                variants={TAB_PANEL_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="font-display text-2xl font-extrabold text-[var(--fg-primary)] sm:text-3xl">
                  {activeProject.title}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--fg-muted)]">
                  {activeProject.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--fg-secondary)]">
                  {activeProject.summary}
                </p>

                <ul className="mt-3.5 space-y-2 text-sm text-[var(--fg-muted)]">
                  {activeProject.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--fg-primary)]" />
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-inset)] p-4 backdrop-blur-md lg:col-span-4">
            <AnimatePresence mode="wait" initial={false} custom={projectDir}>
              <motion.div
                key={`${activeProject.slug}-panel`}
                custom={projectDir}
                variants={TAB_PANEL_VARIANTS}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="flex h-full flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  {activeProject.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="flex items-baseline justify-between border-b border-[var(--border-glass)] pb-2 font-mono text-xs"
                    >
                      <span className="font-medium text-[var(--fg-secondary)]">{m.label}</span>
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
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </div>
      </LiquidGlassCard>

      {/* 02 // AI & AUTOMATION LAB (Full-Width 2x2 Flip Deck — Eliminates Bento Height Mismatch) */}
      <LiquidGlassCard
        id="lab"
        className={cn(
          "scroll-mt-24 p-5 sm:p-6 lg:scroll-mt-28",
          hideSection(labMatches)
        )}
      >
        <div className="border-b border-[var(--border-glass)] pb-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90 lg:font-normal lg:text-[var(--fg-muted)]">
            02 // AI &amp; Automation Lab
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
            Experiments, Hackathons &amp; Agents
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-[var(--fg-secondary)] lg:text-[var(--fg-muted)]">
            <span className="lg:hidden">
              Tap any tile to flip and inspect workflows, hackathon wins, and personal agents.
            </span>
            <span className="hidden lg:inline">
              Click any tile to flip and inspect workflows, hackathon wins, and personal agents.
            </span>
          </p>
        </div>

        <div className="mt-4 grid items-start gap-3.5 sm:grid-cols-2 lg:gap-4">
          {(isFiltering ? matchingLabItems : LAB_ITEMS).map((item) => (
            <LabLiquidTile key={item.id} item={item} />
          ))}
        </div>
      </LiquidGlassCard>

      {/* BALANCED BENTO ROW // 03 CAPABILITIES & STACK (5 cols) + 04 EXPERIENCE (7 cols) — Naturally Equal Height */}
      <div
        className={cn(
          "grid grid-cols-1 gap-5 lg:grid-cols-12",
          hideSection(stackMatches || expMatches, "grid")
        )}
      >
        {/* 03 // FILTERABLE STACK CONSOLE (Reusing exact mobile 4-tab frosted tile on Desktop too) */}
        <LiquidGlassCard
          id="stack"
          className={cn(
            "flex scroll-mt-24 flex-col justify-between p-5 sm:p-6 lg:col-span-5 lg:scroll-mt-28",
            hideSection(stackMatches, "flex")
          )}
        >
          <div>
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border-glass)] pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90 lg:font-normal lg:text-[var(--fg-muted)]">
                  03 // Capabilities &amp; Stack
                </p>
                <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
                  Filter by Domain
                </h2>
              </div>
              <span
                style={{ backgroundColor: "var(--lab-tile-bg)" }}
                className="shrink-0 rounded-lg border border-[var(--border-glass)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--fg-secondary)] lg:text-[var(--fg-muted)]"
              >
                {ALL_SKILLS.length} tools
              </span>
            </div>

            {/* Unified Packed 4-Tab Segmented Switcher (exact phone-version seamless frosted tray on Mobile & PC) */}
            <div
              role="tablist"
              aria-label="Filter skills by domain"
              style={{ backgroundColor: "var(--tab-glass-tray)" }}
              className="relative mt-4 grid grid-cols-4 items-center rounded-xl border border-[var(--border-glass-strong)] p-1 backdrop-blur-[6px] lg:backdrop-blur-md"
            >
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{ x: `${skillFilterIdx * 100}%` }}
                transition={TAB_SLIDE_SPRING}
                className="pointer-events-none absolute top-1 bottom-1 left-1 w-[calc((100%-8px)/4)] rounded-lg bg-[var(--accent-solid-bg)] shadow-sm will-change-transform"
              />
              {MOBILE_SKILL_DOMAINS.map(([id, label]) => {
                const active = skillFilter === id;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSkillFilter(id)}
                    className={cn(
                      "relative z-10 flex cursor-pointer items-center justify-center gap-1 rounded-lg py-1.5 font-mono text-[10.5px] transition-colors duration-300 ease-out",
                      active
                        ? "font-bold text-[var(--accent-solid-fg)]"
                        : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
                    )}
                  >
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {(isFiltering ? matchingSkills : ALL_SKILLS).map((skill) => {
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
                          : "border-[var(--border-glass)] text-[var(--fg-primary)]/90 lg:text-[var(--fg-secondary)]"
                    )}
                  >
                    {skill.name}
                  </span>
                );
              })}
            </div>
          </div>
        </LiquidGlassCard>

        {/* 04 // EXPERIENCE */}
        <LiquidGlassCard
          id="journey"
          className={cn(
            "scroll-mt-24 p-5 sm:p-6 lg:col-span-7 lg:scroll-mt-28",
            hideSection(expMatches)
          )}
        >
          <div className="border-b border-[var(--border-glass)] pb-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90 lg:font-normal lg:text-[var(--fg-muted)]">
              04 // Experience
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
              Where I&apos;ve Contributed
            </h2>
          </div>

          <div className="mt-4 space-y-3.5">
            {(isFiltering ? matchingExperience : PROFILE.experience).map((exp) => (
              <div
                key={exp.company}
                className="rounded-2xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 sm:p-5 lg:bg-[var(--surface-inset)] lg:backdrop-blur-md"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-bold text-[var(--fg-primary)] sm:text-lg">
                      {exp.role} — {exp.company}
                    </h3>
                    <p className="font-mono text-[11px] text-[var(--fg-secondary)] lg:text-[var(--fg-muted)]">
                      {exp.location}
                    </p>
                  </div>
                  <span
                    style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
                    className="rounded-lg border border-[var(--border-glass)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--fg-secondary)]"
                  >
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-3.5 space-y-2 text-[13.5px] text-[var(--fg-primary)]/90 lg:text-[var(--fg-secondary)]">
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
      </div>

      {/* 05 // EDUCATION (Full-Width Compact 3-Column Horizontal Strip on PC) */}
      <LiquidGlassCard
        id="education"
        className={cn(
          "scroll-mt-24 p-5 sm:p-6 lg:scroll-mt-28",
          hideSection(eduMatches)
        )}
      >
        <div className="border-b border-[var(--border-glass)] pb-4">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90 lg:font-normal lg:text-[var(--fg-muted)]">
            05 // Education
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold text-[var(--fg-primary)]">
            Academic Track
          </h2>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-3">
          {(isFiltering ? matchingEducation : PROFILE.education).map((edu, idx) => (
            <div
              key={edu.degree}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-3.5 lg:bg-[var(--surface-inset)] lg:p-4 lg:backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] text-[var(--fg-secondary)] lg:text-[var(--fg-muted)]">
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
                <p className="mt-0.5 text-xs text-[var(--fg-secondary)] lg:text-[var(--fg-muted)]">
                  {edu.institution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </LiquidGlassCard>

      {/* 06 // DIRECT LINE FOOTER */}
      <LiquidGlassCard
        id="contact"
        className={cn(
          "scroll-mt-24 p-5 sm:p-8 lg:scroll-mt-28",
          hideSection(contactMatches)
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/90 lg:font-normal lg:text-[var(--fg-muted)]">
              06 // Let&apos;s Build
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
            className="btn-3d-raised group inline-flex w-full max-w-sm cursor-pointer items-stretch overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--lab-tile-bg)] text-left hover:border-[var(--fg-primary)] focus:outline-none sm:w-auto"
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

            <div className="flex items-center justify-center border-l border-[var(--border-glass-strong)] bg-[var(--lab-tile-open-bg)] px-3.5 text-[var(--fg-muted)] transition group-hover:bg-[var(--accent-solid-bg)] group-hover:text-[var(--accent-solid-fg)]">
              {!copied ? <Copy className="h-4 w-4" /> : <Check className="h-4 w-4" />}
            </div>
          </button>
        </div>

        <div className="mt-7 hidden flex-wrap items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-5 font-mono text-xs text-[var(--fg-subtle)] lg:flex">
          <p>© 2026 Pingaksh Gaur</p>
        </div>
      </LiquidGlassCard>
    </main>
  );
}
