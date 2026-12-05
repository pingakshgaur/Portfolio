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
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

const HOME_SECTIONS = [
  { id: "manifesto", code: "00", label: "Overview" },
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
  const { theme, toggleTheme, particlesEnabled, toggleParticles, setCommandOpen } = useStudioUI();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("manifesto");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close drawer on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Live scroll progress bar (lightweight passive listener)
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
        rootMargin: "-22% 0px -52% 0px",
        threshold: [0.1, 0.35, 0.65],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  // Lock body scroll & handle Escape while navigation sheet is open
  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  function jumpToSection(sectionId: SectionId) {
    setMenuOpen(false);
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

  // Determine active dock tab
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

  const currentContextLabel =
    pathname === "/resume"
      ? "RESUME"
      : pathname.startsWith("/work/tatvax")
        ? "TATVAX"
        : pathname.startsWith("/work/scai")
          ? "SCAI"
          : HOME_SECTIONS.find((s) => s.id === activeSection)?.label.toUpperCase() ?? "PORTFOLIO";

  return (
    <>
      {/* 1. FIXED FROSTED-GLASS MOBILE TOP HEADER (with live scroll-progress torch line) */}
      <header
        aria-label="Mobile top bar"
        style={{
          background:
            theme === "light"
              ? "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(242,244,248,0.74) 100%)"
              : "linear-gradient(180deg, rgba(16,17,22,0.84) 0%, rgba(10,11,15,0.74) 100%)",
          backdropFilter: "blur(24px) saturate(140%)",
          WebkitBackdropFilter: "blur(24px) saturate(140%)",
        }}
        className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-glass-strong)] lg:hidden"
      >
        <div className="mx-auto flex h-14 max-w-[680px] items-center justify-between gap-2 px-4">
          {/* Left: Monogram + Identity + Live Context */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="flex min-w-0 items-center gap-2.5"
          >
            <span
              style={{ backgroundColor: "var(--accent-solid-bg)", color: "var(--accent-solid-fg)" }}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold tracking-tight shadow-sm"
            >
              Pg
            </span>
            <div className="min-w-0 leading-tight">
              <div className="flex items-center gap-1.5">
                <span className="truncate font-display text-xs font-extrabold tracking-tight text-[var(--fg-primary)]">
                  PINGAKSH GAUR
                </span>
                <span className="relative flex h-1.5 w-1.5 shrink-0" title="Open to Work">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
              </div>
              <span className="block font-mono text-[10px] tracking-widest text-[var(--fg-muted)]">
                {currentContextLabel}
              </span>
            </div>
          </Link>

          {/* Right: 1-Tap Recruiter CV Download + Theme Toggle */}
          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={PROFILE.links.cvPath}
              download="Pingaksh_Gaur_CV.pdf"
              aria-label="Download CV PDF"
              style={{
                backgroundColor: "var(--preview-btn-bg)",
                color: "var(--preview-btn-fg)",
              }}
              className="inline-flex h-8 items-center gap-1.5 rounded-xl px-2.5 font-mono text-[11px] font-semibold shadow-sm transition active:scale-95"
            >
              <Download className="h-3.5 w-3.5" />
              <span>CV</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Dark and Light theme"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] text-[var(--fg-primary)] transition active:scale-95"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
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

      {/* 2. EXPANDABLE FROSTED-GLASS NAVIGATION & RECRUITER ACTION SHEET */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation menu">
            {/* Backdrop Dim */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            />

            {/* Frosted Glass Drawer Sheet */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.97 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              style={{
                bottom: "calc(max(0.75rem, env(safe-area-inset-bottom)) + 4.5rem)",
                background:
                  theme === "light"
                    ? "linear-gradient(155deg, rgba(255,255,255,0.92) 0%, rgba(238,241,246,0.88) 100%)"
                    : "linear-gradient(155deg, rgba(22,23,29,0.92) 0%, rgba(11,12,16,0.94) 100%)",
                backdropFilter: "blur(32px) saturate(145%)",
                WebkitBackdropFilter: "blur(32px) saturate(145%)",
              }}
              className="liquid-glass fixed inset-x-3.5 mx-auto max-h-[72vh] max-w-[420px] overflow-y-auto rounded-[24px] p-4 shadow-2xl"
            >
              {/* Sheet Header */}
              <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                    Navigation // Quick Jump
                  </p>
                  <p className="mt-0.5 font-display text-sm font-bold text-[var(--fg-primary)]">
                    Explore Portfolio
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-glass)] bg-[var(--surface-inset)] text-[var(--fg-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Section Jump Grid (2x3 solid opaque tiles) */}
              <div className="mt-3.5 grid grid-cols-2 gap-2">
                {HOME_SECTIONS.map((sec) => {
                  const isCurrent = pathname === "/" && activeSection === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      style={{ backgroundColor: "var(--lab-tile-bg)" }}
                      className={cn(
                        "flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition active:scale-[0.98]",
                        isCurrent
                          ? "border-[var(--border-glass-strong)] text-[var(--fg-primary)]"
                          : "border-[var(--border-glass)] text-[var(--fg-secondary)]"
                      )}
                    >
                      <span className="flex items-center gap-2 font-mono text-xs">
                        <span className="text-[10px] text-[var(--fg-subtle)]">{sec.code}</span>
                        <span className={cn(isCurrent && "font-semibold")}>{sec.label}</span>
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

              {/* Direct Case Studies */}
              <div className="mt-3.5 border-t border-[var(--border-glass)] pt-3">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                  Case Studies
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {PROJECTS.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/work/${proj.slug}`}
                      onClick={() => setMenuOpen(false)}
                      style={{ backgroundColor: "var(--lab-tile-bg)" }}
                      className={cn(
                        "flex items-center justify-between gap-1.5 rounded-xl border px-3 py-2 font-mono text-[11px] transition active:scale-[0.98]",
                        pathname === `/work/${proj.slug}`
                          ? "border-[var(--border-glass-strong)] font-semibold text-[var(--fg-primary)]"
                          : "border-[var(--border-glass)] text-[var(--fg-secondary)]"
                      )}
                    >
                      <span className="truncate">
                        {proj.slug === "scai-assistant" ? "SCAI" : "TatvaX"}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-70" />
                    </Link>
                  ))}
                </div>
              </div>

              {/* 1-Tap Recruiter Actions */}
              <div className="mt-3.5 border-t border-[var(--border-glass)] pt-3">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[var(--fg-muted)]">
                  Recruiter Quick Actions
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={copyEmail}
                    style={{ backgroundColor: "var(--lab-tile-bg)" }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-glass)] px-3 py-2 font-mono text-[11px] text-[var(--fg-primary)] transition active:scale-[0.98]"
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
                      backgroundColor: "var(--accent-solid-bg)",
                      color: "var(--accent-solid-fg)",
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] font-semibold transition active:scale-[0.98]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download CV</span>
                  </a>

                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-[#0d1117] px-3 py-2 font-mono text-[11px] font-medium text-white transition active:scale-[0.98]"
                  >
                    <GitHubMark className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>

                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0A66C2] bg-[#0A66C2] px-3 py-2 font-mono text-[11px] font-medium text-white transition active:scale-[0.98]"
                  >
                    <LinkedInMark className="h-3.5 w-3.5" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* Display Controls Footer */}
              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border-glass)] pt-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-glass)] py-2 font-mono text-[11px] text-[var(--fg-primary)]"
                >
                  {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                  <span>{theme === "dark" ? "Light" : "Dark"}</span>
                </button>

                <button
                  type="button"
                  onClick={toggleParticles}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-glass)] py-2 font-mono text-[11px] text-[var(--fg-primary)]"
                >
                  <Sparkles className={cn("h-3.5 w-3.5", !particlesEnabled && "opacity-40")} />
                  <span>{particlesEnabled ? "FX On" : "FX Off"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setCommandOpen(true);
                  }}
                  style={{ backgroundColor: "var(--lab-tile-bg)" }}
                  className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[var(--border-glass)] py-2 font-mono text-[11px] text-[var(--fg-primary)]"
                >
                  <Search className="h-3.5 w-3.5" />
                  <span>Search</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. THUMB-ZONE FLOATING FROSTED-GLASS BOTTOM DOCK */}
      <nav
        aria-label="Mobile quick navigation"
        style={{
          bottom: "max(0.75rem, env(safe-area-inset-bottom))",
        }}
        className="pointer-events-none fixed inset-x-0 z-50 flex justify-center px-3 lg:hidden"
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
          className="pointer-events-auto grid w-full max-w-[420px] grid-cols-5 items-center gap-1 rounded-[20px] border border-[var(--border-glass-strong)] p-1.5"
        >
          {/* Tab 1: Home */}
          <Link
            href="/"
            onClick={() => {
              setMenuOpen(false);
              if (pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveSection("manifesto");
              }
            }}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "home" && !menuOpen
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "home" && !menuOpen && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <Home className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Home</span>
          </Link>

          {/* Tab 2: Projects */}
          <button
            type="button"
            onClick={() => jumpToSection("projects")}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "projects" && !menuOpen
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "projects" && !menuOpen && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <Layers className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Work</span>
          </button>

          {/* Tab 3: Stack */}
          <button
            type="button"
            onClick={() => jumpToSection("stack")}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "stack" && !menuOpen
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "stack" && !menuOpen && (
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
            onClick={() => setMenuOpen(false)}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              activeTab === "resume" && !menuOpen
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {activeTab === "resume" && !menuOpen && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            <FileText className="relative z-10 h-4 w-4" />
            <span className="relative z-10">Resume</span>
          </Link>

          {/* Tab 5: Expandable Menu Sheet */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "relative flex flex-col items-center justify-center gap-0.5 rounded-2xl py-2 font-mono text-[10px] transition-colors",
              menuOpen
                ? "font-semibold text-[var(--accent-solid-fg)]"
                : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
            )}
          >
            {menuOpen && (
              <motion.span
                layoutId="mobile-dock-pill"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="absolute inset-0 rounded-2xl bg-[var(--accent-solid-bg)] shadow-sm"
              />
            )}
            {menuOpen ? (
              <X className="relative z-10 h-4 w-4" />
            ) : (
              <Menu className="relative z-10 h-4 w-4" />
            )}
            <span className="relative z-10">{menuOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </nav>
    </>
  );
}
