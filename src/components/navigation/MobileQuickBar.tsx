"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  Download,
  FileText,
  Home,
  Layers,
  Menu,
  Moon,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

const HOME_SECTIONS = [
  { id: "manifesto", code: "00", label: "Home" },
  { id: "projects", code: "01", label: "Projects" },
  { id: "lab", code: "02", label: "AI Lab" },
  { id: "stack", code: "03", label: "Stack" },
  { id: "journey", code: "04", label: "Journey" },
  { id: "contact", code: "05", label: "Contact" },
] as const;

type SectionId = (typeof HOME_SECTIONS)[number]["id"];

export function MobileQuickBar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    particlesEnabled,
    toggleParticles,
    mobileDrawerOpen,
    setMobileDrawerOpen,
  } = useStudioUI();

  const [activeSection, setActiveSection] = useState<SectionId>("manifesto");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [istTime, setIstTime] = useState("--:-- IST");
  const [emailCopied, setEmailCopied] = useState(false);
  const [statusFlipped, setStatusFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close drawer on route change
  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [pathname, setMobileDrawerOpen]);

  // Live Bengaluru IST clock for side panel
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    updateClock();
    const timer = setInterval(updateClock, 15000);
    return () => clearInterval(timer);
  }, []);

  // Live scroll progress bar
  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [pathname]);

  // Scroll-spy for home page sections
  useEffect(() => {
    if (pathname !== "/") return;

    const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.1, 0.35, 0.65],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Lock body scroll & Escape-to-close while side panel is open
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileDrawerOpen, setMobileDrawerOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  function jumpToSection(sectionId: SectionId) {
    setMobileDrawerOpen(false);
    if (pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(sectionId);
        return;
      }
    }
    router.push(`/#${sectionId}`);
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
    setEmailCopied(true);
    if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setEmailCopied(false), 2000);
  }

  const activeTab: "home" | "projects" | "stack" | "resume" =
    pathname === "/resume"
      ? "resume"
      : pathname.startsWith("/work")
        ? "projects"
        : activeSection === "projects"
          ? "projects"
          : activeSection === "lab" || activeSection === "stack" || activeSection === "journey"
            ? "stack"
            : "home";

  return (
    <>
      {/* 1. FIXED FROSTED-GLASS MOBILE TOP PANEL
          Left: [Menu Button] -> [Pg Logo + Name]
          Right Edge: [Particles Toggle] beside [Theme Toggle] */}
      <header
        aria-label="Mobile top bar"
        style={{
          background:
            theme === "light"
              ? "linear-gradient(180deg, rgba(255,255,255,0.84) 0%, rgba(240,243,248,0.76) 100%)"
              : "linear-gradient(180deg, rgba(16,17,22,0.86) 0%, rgba(10,11,15,0.78) 100%)",
          backdropFilter: "blur(26px) saturate(145%)",
          WebkitBackdropFilter: "blur(26px) saturate(145%)",
        }}
        className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-glass-strong)] lg:hidden"
      >
        <div className="mx-auto flex h-14 max-w-[720px] items-center justify-between gap-2 px-3.5">
          {/* Left: Menu Button (to the left of the logo) + Pg Logo */}
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
              aria-expanded={mobileDrawerOpen}
              aria-label={mobileDrawerOpen ? "Close profile side panel" : "Open profile side panel"}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] text-[var(--fg-primary)] transition active:scale-95"
            >
              {mobileDrawerOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>

            <Link
              href="/"
              onClick={() => {
                setMobileDrawerOpen(false);
                if (pathname === "/") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                  setActiveSection("manifesto");
                }
              }}
              className="flex min-w-0 items-center gap-2"
            >
              <span
                style={{
                  backgroundColor: "var(--accent-solid-bg)",
                  color: "var(--accent-solid-fg)",
                }}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold tracking-tight shadow-sm"
              >
                Pg
              </span>
              <div className="min-w-0 leading-tight">
                <span className="block truncate font-display text-xs font-extrabold tracking-tight text-[var(--fg-primary)]">
                  PINGAKSH GAUR
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[9.5px] tracking-wider text-[var(--fg-muted)]">
                  <span className="inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  BENGALURU · IN
                </span>
              </div>
            </Link>
          </div>

          {/* Right Edge: Background Particles Button beside Theme Switch */}
          <div className="flex shrink-0 items-center overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)]">
            <button
              type="button"
              onClick={toggleParticles}
              title={
                particlesEnabled
                  ? "Particles ON — Tap to turn OFF"
                  : "Particles OFF — Tap to turn ON"
              }
              aria-label={particlesEnabled ? "Turn particles off" : "Turn particles on"}
              aria-pressed={particlesEnabled}
              className="relative flex h-9 w-9 items-center justify-center text-[var(--fg-primary)] transition active:scale-95"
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
                className="pointer-events-none absolute inset-0 m-auto h-5 w-5"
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

            <div className="h-5 w-px bg-[var(--border-glass-strong)]" />

            <button
              type="button"
              onClick={toggleTheme}
              title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
              aria-label="Toggle Dark and Light theme"
              className="flex h-9 w-9 items-center justify-center text-[var(--fg-primary)] transition active:scale-95"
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

        {/* Live Scroll Progress Torch Hairline */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            style={{
              width: `${Math.round(scrollProgress * 100)}%`,
              backgroundColor: "var(--torch-blue)",
              boxShadow: "var(--torch-glow)",
            }}
            className="h-full transition-[width] duration-100 ease-out"
          />
        </div>
      </header>

      {/* 2. LEFT SLIDE-OUT FROSTED-GLASS PROFILE SIDE PANEL
          Shows Portrait, STATUS, LANGUAGE, GitHub, LinkedIn, View Resume + Quick Navigation */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Profile and navigation side panel"
          >
            {/* Dimmed Glass Backdrop */}
            <motion.button
              type="button"
              aria-label="Close side panel"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm"
            />

            {/* Left Slide-Out Thick Frosted Glass Drawer */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              style={{
                background:
                  theme === "light"
                    ? "linear-gradient(150deg, rgba(255,255,255,0.92) 0%, rgba(238,242,248,0.88) 100%)"
                    : "linear-gradient(150deg, rgba(20,22,28,0.94) 0%, rgba(10,11,15,0.96) 100%)",
                backdropFilter: "blur(36px) saturate(145%)",
                WebkitBackdropFilter: "blur(36px) saturate(145%)",
              }}
              className="liquid-glass fixed inset-y-0 left-0 flex w-[86vw] max-w-[330px] flex-col justify-between overflow-y-auto border-r border-[var(--border-glass-strong)] p-4 shadow-2xl"
            >
              {/* Subtle 10% Dotted-Grid Overlay matching desktop IdentityRail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-10 blur-[0.4px]"
                style={{
                  backgroundImage:
                    theme === "light"
                      ? "radial-gradient(circle, #0f172a 1.15px, transparent 1.15px)"
                      : "radial-gradient(circle, #ffffff 1.15px, transparent 1.15px)",
                  backgroundSize: "16px 16px",
                  backgroundPosition: "8px 8px",
                }}
              />

              <div className="relative z-10 space-y-4">
                {/* Drawer Telemetry Top Row */}
                <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3 font-mono text-[10.5px] text-[var(--fg-muted)]">
                  <span className="inline-flex items-center gap-2 text-[var(--fg-primary)]">
                    <span className="relative flex h-2 w-2">
                      <span
                        style={{ backgroundColor: "var(--torch-blue)" }}
                        className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
                      />
                      <span
                        style={{
                          backgroundColor: "var(--torch-blue)",
                          boxShadow: "var(--torch-glow)",
                        }}
                        className="relative inline-flex h-2 w-2 rounded-full"
                      />
                    </span>
                    BENGALURU · {istTime}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    aria-label="Close side panel"
                    className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-glass)] bg-[var(--surface-inset)] text-[var(--fg-primary)]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Compact Profile Portrait + Name */}
                <div className="flex items-center gap-3">
                  <div
                    onContextMenu={(e) => e.preventDefault()}
                    className="relative h-16 w-16 shrink-0 select-none overflow-hidden rounded-2xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)]"
                  >
                    {!imgError ? (
                      <img
                        src={PROFILE.photo.src}
                        alt={PROFILE.photo.alt}
                        draggable={false}
                        onError={() => setImgError(true)}
                        className="pointer-events-none h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-[var(--fg-primary)]">
                        {PROFILE.initials}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h2 className="font-display text-lg leading-tight font-extrabold tracking-tight text-[var(--fg-primary)]">
                      PINGAKSH GAUR
                    </h2>
                    <p className="mt-0.5 font-mono text-[10.5px] text-[var(--fg-muted)]">
                      AI Systems · Software Dev · Product
                    </p>
                  </div>
                </div>

                {/* STATUS (Tap-to-reveal After Dec 2026) + LANGUAGE Solid Tiles */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setStatusFlipped((s) => !s)}
                    style={{ backgroundColor: "var(--lab-tile-bg)" }}
                    className="rounded-xl border border-emerald-500/35 px-3 py-2 text-left transition active:scale-[0.98]"
                  >
                    <span className="flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-wider text-emerald-500">
                      <span className="relative flex h-1.5 w-1.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      </span>
                      Status
                    </span>
                    <strong
                      className={cn(
                        "mt-0.5 block text-xs font-semibold",
                        theme === "light" ? "text-emerald-700" : "text-emerald-400"
                      )}
                    >
                      {statusFlipped ? "After Dec 2026" : "Open to Work"}
                    </strong>
                  </button>

                  <div
                    style={{ backgroundColor: "var(--lab-tile-bg)" }}
                    className="rounded-xl border border-[var(--border-glass)] px-3 py-2"
                  >
                    <span className="block font-mono text-[9.5px] uppercase tracking-wider text-[var(--fg-subtle)]">
                      Language
                    </span>
                    <strong className="mt-0.5 block text-xs font-semibold text-[var(--fg-primary)]">
                      English &amp; Hindi
                    </strong>
                  </div>
                </div>

                {/* Official Brand GitHub (Black-White) & LinkedIn (Blue-White) 3D Buttons */}
                <div className="grid grid-cols-2 gap-2">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d-raised inline-flex items-center justify-start gap-2 rounded-xl border border-white/25 bg-[#0d1117] px-3 py-2.5 text-left font-mono text-xs font-medium text-white"
                  >
                    <GitHubMark className="h-3.5 w-3.5 shrink-0" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-3d-raised inline-flex items-center justify-start gap-2 rounded-xl border border-[#0A66C2] bg-[#0A66C2] px-3 py-2.5 text-left font-mono text-xs font-medium text-white"
                  >
                    <LinkedInMark className="h-3.5 w-3.5 shrink-0" />
                    <span>LinkedIn</span>
                  </a>
                </div>

                {/* Full-Width View Resume 3D Button */}
                <Link
                  href="/resume"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="btn-3d-raised flex w-full items-center justify-start gap-2.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--accent-solid-bg)] px-3.5 py-2.5 text-left font-mono text-xs font-semibold text-[var(--accent-solid-fg)]"
                >
                  <FileText className="h-3.5 w-3.5 shrink-0" />
                  <span>View Resume</span>
                </Link>

                {/* Quick Recruiter Actions: Copy Email + Download CV */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    style={{ backgroundColor: "var(--lab-tile-bg)" }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-glass)] px-2.5 py-2 font-mono text-[11px] text-[var(--fg-primary)] transition active:scale-[0.98]"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PROFILE.links.cvPath}
                    download="Pingaksh_Gaur_CV.pdf"
                    style={{
                      backgroundColor: "var(--preview-btn-bg)",
                      color: "var(--preview-btn-fg)",
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 font-mono text-[11px] font-semibold transition active:scale-[0.98]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>CV PDF</span>
                  </a>
                </div>

                {/* Section Navigation Grid */}
                <div className="border-t border-[var(--border-glass)] pt-3">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                    Jump To Section
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {HOME_SECTIONS.map((sec) => {
                      const isCurrent = pathname === "/" && activeSection === sec.id;
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => jumpToSection(sec.id)}
                          style={{ backgroundColor: "var(--lab-tile-bg)" }}
                          className={cn(
                            "flex items-center justify-between rounded-xl border px-2.5 py-2 text-left font-mono text-[11px] transition active:scale-[0.98]",
                            isCurrent
                              ? "border-[var(--border-glass-strong)] font-semibold text-[var(--fg-primary)]"
                              : "border-[var(--border-glass)] text-[var(--fg-secondary)]"
                          )}
                        >
                          <span>
                            <span className="mr-1.5 text-[9.5px] text-[var(--fg-subtle)]">
                              {sec.code}
                            </span>
                            {sec.label}
                          </span>
                          {isCurrent && (
                            <span
                              style={{
                                backgroundColor: "var(--torch-blue)",
                                boxShadow: "var(--torch-glow)",
                              }}
                              className="h-1.5 w-1.5 rounded-full"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Direct Case Studies */}
                <div className="border-t border-[var(--border-glass)] pt-3">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                    Case Studies
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {PROJECTS.map((proj) => (
                      <Link
                        key={proj.slug}
                        href={`/work/${proj.slug}`}
                        onClick={() => setMobileDrawerOpen(false)}
                        style={{ backgroundColor: "var(--lab-tile-bg)" }}
                        className="flex items-center justify-between gap-1 rounded-xl border border-[var(--border-glass)] px-2.5 py-2 font-mono text-[11px] text-[var(--fg-secondary)] transition hover:text-[var(--fg-primary)]"
                      >
                        <span className="truncate">
                          {proj.slug === "scai-assistant" ? "SCAI" : "TatvaX"}
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <p className="relative z-10 mt-4 border-t border-[var(--border-glass)] pt-3 font-mono text-[10px] text-[var(--fg-subtle)]">
                Presidency University · BCA DS &apos;28
              </p>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. CLEAN 4-TAB THUMB-ZONE FLOATING FROSTED-GLASS BOTTOM DOCK */}
      <nav
        aria-label="Mobile quick navigation"
        style={{
          bottom: "max(0.75rem, env(safe-area-inset-bottom))",
        }}
        className="pointer-events-none fixed inset-x-0 z-40 flex justify-center px-4 lg:hidden"
      >
        <div
          style={{
            background:
              theme === "light"
                ? "linear-gradient(145deg, rgba(255,255,255,0.86) 0%, rgba(235,239,246,0.82) 100%)"
                : "linear-gradient(145deg, rgba(22,24,30,0.86) 0%, rgba(11,12,16,0.88) 100%)",
            backdropFilter: "blur(26px) saturate(145%)",
            WebkitBackdropFilter: "blur(26px) saturate(145%)",
            boxShadow:
              theme === "light"
                ? "inset 0 1px 0 rgba(255,255,255,0.95), 0 14px 36px -10px rgba(15,23,42,0.28)"
                : "inset 0 1px 0 rgba(255,255,255,0.28), 0 16px 40px -10px rgba(0,0,0,0.85)",
          }}
          className="pointer-events-auto grid w-full max-w-[360px] grid-cols-4 items-center gap-1 rounded-[20px] border border-[var(--border-glass-strong)] p-1.5"
        >
          {/* Tab 1: Home (PORTFOLIO // EDITION 2026) */}
          <Link
            href="/"
            onClick={() => {
              setMobileDrawerOpen(false);
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveSection("manifesto");
              }
            }}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "home"
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "home" && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <Home className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Home</span>
          </Link>

          {/* Tab 2: Work / Projects */}
          <button
            type="button"
            onClick={() => jumpToSection("projects")}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "projects"
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "projects" && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <Layers className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Projects</span>
          </button>

          {/* Tab 3: Stack */}
          <button
            type="button"
            onClick={() => jumpToSection("stack")}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "stack"
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "stack" && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <Cpu className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Stack</span>
          </button>

          {/* Tab 4: Resume */}
          <Link
            href="/resume"
            onClick={() => setMobileDrawerOpen(false)}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "resume"
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "resume" && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <FileText className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Resume</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
