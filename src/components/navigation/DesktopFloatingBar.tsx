"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Clock,
  Cpu,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { searchSiteEntries, type SearchEntry } from "@/data/searchIndex";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { scheduleGlassBlueFlash } from "@/lib/glassFlash";
import { cn } from "@/lib/utils";

const DESKTOP_DOCK_SECTIONS = [
  { id: "manifesto", label: "Home", icon: Home },
  { id: "projects", label: "Projects", icon: Layers },
  { id: "lab", label: "AI Lab", icon: BrainCircuit },
  { id: "stack", label: "Stack", icon: Cpu },
  { id: "journey", label: "Work", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Email", icon: Mail },
] as const;

type DesktopSectionId = (typeof DESKTOP_DOCK_SECTIONS)[number]["id"];

const SUGGESTED_KEYWORDS = [
  "TatvaX",
  "Virpn",
  "SCAI",
  "Python",
  "FastAPI",
  "Hackathon",
  "Resume",
];

export function DesktopFloatingBar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    particlesEnabled,
    toggleParticles,
    desktopSearchOpen,
    setDesktopSearchOpen,
    desktopSearchQuery,
    setDesktopSearchQuery,
    pendingDesktopFlash,
    setPendingDesktopFlash,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  } = useStudioUI();

  const [pressedFlash, setPressedFlash] = useState<{ id: DesktopSectionId; seq: number } | null>(
    null
  );
  const flashSeqRef = useRef(0);
  const buttonFlashTimerRef = useRef<number | null>(null);
  const flashCleanupRef = useRef<(() => void) | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const barContainerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return () => {
      flashCleanupRef.current?.();
      if (buttonFlashTimerRef.current !== null) {
        window.clearTimeout(buttonFlashTimerRef.current);
      }
    };
  }, []);

  function triggerButtonBlueFlash(sectionId: DesktopSectionId) {
    if (buttonFlashTimerRef.current !== null) {
      window.clearTimeout(buttonFlashTimerRef.current);
    }
    flashSeqRef.current += 1;
    setPressedFlash({ id: sectionId, seq: flashSeqRef.current });
    buttonFlashTimerRef.current = window.setTimeout(() => {
      setPressedFlash(null);
      buttonFlashTimerRef.current = null;
    }, 620);
  }

  function triggerGlassBlueFlash(sectionId: DesktopSectionId) {
    flashCleanupRef.current?.();
    flashCleanupRef.current = scheduleGlassBlueFlash(sectionId);
  }

  // Fulfill cross-page jumps from /resume or /work/* -> "/" with smooth scroll + blue glass flash
  useEffect(() => {
    if (pathname !== "/" || !pendingDesktopFlash) return;
    const targetId = pendingDesktopFlash as DesktopSectionId;
    setPendingDesktopFlash(null);

    let rafId = 0;
    let attempts = 0;

    const locateAndFlash = () => {
      const target = document.getElementById(targetId);
      if (!target) {
        if (attempts < 30) {
          attempts += 1;
          rafId = window.requestAnimationFrame(locateAndFlash);
        }
        return;
      }

      triggerButtonBlueFlash(targetId);

      if (targetId === "manifesto") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      triggerGlassBlueFlash(targetId);
    };

    rafId = window.requestAnimationFrame(locateAndFlash);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, pendingDesktopFlash, setPendingDesktopFlash]);

  // Auto-focus inline search input & Escape / click-outside close
  useEffect(() => {
    if (!desktopSearchOpen) return;
    const focusId = window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDesktopSearchQuery("");
        setDesktopSearchOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (barContainerRef.current && !barContainerRef.current.contains(e.target as Node)) {
        setDesktopSearchQuery("");
        setDesktopSearchOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.clearTimeout(focusId);
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, [desktopSearchOpen, setDesktopSearchOpen, setDesktopSearchQuery]);

  // Auto-close desktop search if viewport shrinks below lg
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (!mq.matches) {
        setDesktopSearchOpen(false);
        setDesktopSearchQuery("");
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setDesktopSearchOpen, setDesktopSearchQuery]);

  const [selectedResultIdx, setSelectedResultIdx] = useState<number>(-1);
  const resultButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const liveResults = useMemo(
    () => (desktopSearchOpen ? searchSiteEntries(desktopSearchQuery) : []),
    [desktopSearchOpen, desktopSearchQuery]
  );

  const visibleResults = useMemo(() => liveResults.slice(0, 8), [liveResults]);

  const hasQuery = desktopSearchQuery.trim().length > 0;

  // Reset tile selection whenever search opens/closes or query changes so typing & Left/Right stay in the text box
  useEffect(() => {
    setSelectedResultIdx(-1);
  }, [desktopSearchQuery, desktopSearchOpen]);

  // Keep the highlighted suggestion tile scrolled into view
  useEffect(() => {
    if (selectedResultIdx >= 0) {
      resultButtonRefs.current[selectedResultIdx]?.scrollIntoView({ block: "nearest" });
    }
  }, [selectedResultIdx]);

  function handleSearchInputKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (!hasQuery || visibleResults.length === 0) return;
    const count = visibleResults.length;

    // Column-first order for vertical traversal: finish left column (0, 2, 4...), then right column (1, 3, 5...)
    const leftCol: number[] = [];
    const rightCol: number[] = [];
    for (let i = 0; i < count; i++) {
      if (i % 2 === 0) leftCol.push(i);
      else rightCol.push(i);
    }
    const columnOrder = [...leftCol, ...rightCol];

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedResultIdx((prev) => {
        const pos = columnOrder.indexOf(prev);
        if (pos === -1) return columnOrder[0];
        if (pos + 1 < columnOrder.length) return columnOrder[pos + 1];
        return -1;
      });
      return;
    }

    if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedResultIdx((prev) => {
        const pos = columnOrder.indexOf(prev);
        if (pos === -1) return columnOrder[columnOrder.length - 1];
        if (pos - 1 >= 0) return columnOrder[pos - 1];
        return -1;
      });
      return;
    }

    // Left / Right move the text cursor normally while typing (selectedResultIdx === -1),
    // and switch across tiles once a suggestion is highlighted (selectedResultIdx >= 0)
    if (e.key === "ArrowRight" && selectedResultIdx >= 0) {
      e.preventDefault();
      setSelectedResultIdx((prev) => (prev + 1) % count);
      return;
    }

    if (e.key === "ArrowLeft" && selectedResultIdx >= 0) {
      e.preventDefault();
      setSelectedResultIdx((prev) => (prev - 1 + count) % count);
      return;
    }
  }

  function jumpToSection(sectionId: DesktopSectionId) {
    triggerButtonBlueFlash(sectionId);
    if (pathname === "/") {
      if (sectionId === "manifesto") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        triggerGlassBlueFlash("manifesto");
        return;
      }
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        triggerGlassBlueFlash(sectionId);
        return;
      }
    }
    setPendingDesktopFlash(sectionId);
    router.push(sectionId === "manifesto" ? "/" : `/#${sectionId}`);
  }

  function closeDesktopSearch() {
    setDesktopSearchQuery("");
    setDesktopSearchOpen(false);
  }

  function handleSelectResult(entry: SearchEntry) {
    if (desktopSearchQuery.trim()) {
      addRecentSearch(desktopSearchQuery.trim());
    }
    setDesktopSearchOpen(false);
    setDesktopSearchQuery("");

    if (entry.href && (!entry.sectionId || pathname !== "/")) {
      router.push(entry.href);
      return;
    }
    if (entry.sectionId) {
      jumpToSection(entry.sectionId as DesktopSectionId);
      return;
    }
    if (entry.href) {
      router.push(entry.href);
    }
  }

  return (
    <div ref={barContainerRef} className="sticky top-0 z-30 -mt-8 hidden select-none pt-8 pb-1 lg:block">
      {/* Feathered blur + gradient veil softening scrolling content passing underneath the floating top panel */}
      <div
        aria-hidden="true"
        style={{
          background:
            theme === "light"
              ? "linear-gradient(to bottom, rgba(220,224,231,0.92) 0%, rgba(220,224,231,0.62) 56%, rgba(220,224,231,0) 100%)"
              : "linear-gradient(to bottom, rgba(7,7,8,0.94) 0%, rgba(7,7,8,0.66) 56%, rgba(7,7,8,0) 100%)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          maskImage: "linear-gradient(to bottom, black 58%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 58%, transparent 100%)",
        }}
        className="pointer-events-none absolute -inset-x-4 top-0 -bottom-5 z-0"
      />

      {/* Floating Thick-Glass PC Top Panel (Reusing exact mobile floating-dock lens, icons & inline search) */}
      <nav
        aria-label="Desktop portfolio navigation"
        style={{
          backdropFilter: "blur(22px) saturate(140%)",
          WebkitBackdropFilter: "blur(22px) saturate(140%)",
          boxShadow:
            theme === "light"
              ? "inset 0 1.5px 0 0 rgba(255,255,255,0.96), inset 0 -2px 0 0 rgba(15,23,42,0.12), 0 16px 38px -8px rgba(15,23,42,0.28), 0 4px 14px -2px rgba(15,23,42,0.14)"
              : "inset 0 1.5px 0 0 rgba(255,255,255,0.42), inset 0 -2px 0 0 rgba(255,255,255,0.12), 0 20px 44px -8px rgba(0,0,0,0.88), 0 6px 16px -2px rgba(0,0,0,0.65)",
        }}
        className="liquid-glass relative z-10 overflow-hidden rounded-[22px] [contain:layout_style]"
      >
        <div className="flex items-center justify-between gap-3 px-2.5 py-2">
          {!desktopSearchOpen ? (
            <>
              {/* Left: Enlarged 7-Section Floating Dock with Transient Press-Flash Blue Glass Lens */}
              <div className="relative grid flex-1 grid-cols-7 items-center">
                {DESKTOP_DOCK_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isFlashing = pressedFlash?.id === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className="group relative z-10 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl py-1.5 select-none focus:outline-none"
                    >
                      <AnimatePresence>
                        {isFlashing && (
                          <motion.span
                            key={pressedFlash.seq}
                            aria-hidden="true"
                            initial={{ opacity: 0, scale: 0.88 }}
                            animate={{
                              opacity: 1,
                              scale: 1,
                              transition: {
                                opacity: { duration: 0.16, ease: "easeOut" },
                                scale: { type: "spring", stiffness: 420, damping: 24, mass: 0.7 },
                              },
                            }}
                            exit={{
                              opacity: 0,
                              scale: 0.96,
                              transition: {
                                duration: 0.5,
                                ease: [0.22, 1, 0.36, 1],
                              },
                            }}
                            style={{
                              background:
                                theme === "light"
                                  ? "radial-gradient(ellipse at 50% 45%, rgba(2,132,199,0.20) 0%, rgba(2,132,199,0.08) 65%, rgba(2,132,199,0.02) 100%)"
                                  : "radial-gradient(ellipse at 50% 45%, rgba(56,189,248,0.24) 0%, rgba(56,189,248,0.09) 65%, rgba(56,189,248,0.03) 100%)",
                              border:
                                theme === "light"
                                  ? "1.5px solid rgba(2,132,199,0.72)"
                                  : "1.5px solid rgba(56,189,248,0.78)",
                              boxShadow:
                                theme === "light"
                                  ? "inset 0 1px 0 rgba(255,255,255,0.85), 0 0 16px 0 rgba(2,132,199,0.32)"
                                  : "inset 0 1px 0 rgba(186,230,253,0.45), 0 0 20px 0 rgba(56,189,248,0.48)",
                            }}
                            className="pointer-events-none absolute inset-y-0 right-0.5 left-0.5 z-20 rounded-2xl"
                          />
                        )}
                      </AnimatePresence>

                      <span
                        style={
                          isFlashing
                            ? { color: theme === "light" ? "#0369a1" : "#38bdf8" }
                            : undefined
                        }
                        className={cn(
                          "relative z-10 flex items-center justify-center transition-colors duration-500",
                          !isFlashing &&
                            "text-[var(--fg-secondary)] opacity-80 group-hover:text-[var(--fg-primary)] group-hover:opacity-100"
                        )}
                      >
                        <Icon className="h-[19px] w-[19px]" strokeWidth={isFlashing ? 2.2 : 1.75} />
                      </span>
                      <span
                        style={
                          isFlashing
                            ? { color: theme === "light" ? "#0369a1" : "#38bdf8" }
                            : undefined
                        }
                        className={cn(
                          "relative z-10 whitespace-nowrap font-mono text-[10px] leading-none tracking-tight transition-colors duration-500",
                          isFlashing
                            ? "font-bold"
                            : "font-medium text-[var(--fg-secondary)] opacity-85 group-hover:text-[var(--fg-primary)] group-hover:opacity-100"
                        )}
                      >
                        {sec.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Edge: Mobile-Style Symmetrical 3-Button Capsule [Search | Effects | Theme] */}
              <div className="grid shrink-0 grid-cols-3 divide-x divide-[var(--border-glass-strong)] overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)]">
                <button
                  type="button"
                  onClick={() => setDesktopSearchOpen(true)}
                  title="Search everything in portfolio"
                  aria-label="Open search"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)] active:scale-95"
                >
                  <motion.span
                    layoutId="desktop-search-icon"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="flex items-center justify-center"
                  >
                    <Search className="h-4 w-4" />
                  </motion.span>
                </button>

                <button
                  type="button"
                  onClick={toggleParticles}
                  title={
                    particlesEnabled
                      ? "Effects ON (Particles & Glow) — Click to turn OFF"
                      : "Effects OFF — Click to turn ON"
                  }
                  aria-label={particlesEnabled ? "Turn effects off" : "Turn effects on"}
                  aria-pressed={particlesEnabled}
                  className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)] active:scale-95"
                >
                  <Sparkles
                    className={cn(
                      "h-4 w-4 transition-opacity duration-200",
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

                <button
                  type="button"
                  onClick={(e) => toggleTheme(e)}
                  title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
                  aria-label="Toggle Dark and Light theme"
                  className="flex h-10 w-10 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)] active:scale-95"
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
                        <Sun className="h-4 w-4" />
                      ) : (
                        <Moon className="h-4 w-4" />
                      )}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            </>
          ) : (
            /* INLINE MORPHING SEARCH BAR (Exact same mechanism as phone!) */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (desktopSearchQuery.trim()) {
                  addRecentSearch(desktopSearchQuery.trim());
                }
                const target =
                  selectedResultIdx >= 0
                    ? visibleResults[selectedResultIdx]
                    : visibleResults[0];
                if (target) {
                  handleSelectResult(target);
                }
              }}
              className="flex h-[46px] w-full items-center gap-3 px-2"
            >
              <motion.span
                layoutId="desktop-search-icon"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
                className="flex shrink-0 items-center justify-center text-[var(--torch-blue)]"
              >
                <Search className="h-4.5 w-4.5" />
              </motion.span>

              <motion.input
                ref={searchInputRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, delay: 0.04 }}
                type="search"
                value={desktopSearchQuery}
                onChange={(e) => setDesktopSearchQuery(e.target.value)}
                onKeyDown={handleSearchInputKeyDown}
                onMouseDown={() => setSelectedResultIdx(-1)}
                placeholder="Search skills, projects, tools, experience, anything..."
                aria-label="Search every keyword in portfolio"
                className="w-full select-text bg-transparent font-sans text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />

              <div className="flex shrink-0 items-center gap-2">
                {hasQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setDesktopSearchQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search text"
                    className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-[var(--surface-inset-strong)] text-[var(--fg-primary)] transition hover:opacity-90 active:scale-90"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeDesktopSearch}
                  aria-label="Close search bar"
                  className="cursor-pointer rounded-lg px-2 py-1 font-mono text-xs font-medium text-[var(--fg-secondary)] transition hover:bg-[var(--surface-inset-strong)] hover:text-[var(--fg-primary)] active:opacity-70"
                >
                  Done
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ATTACHED INLINE SEARCH RIBBON (Recent Searches + Quick Keywords + Live Cross-Site Matches) */}
        <AnimatePresence>
          {desktopSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-[var(--border-glass)]"
            >
              <div className="no-scrollbar max-h-[38vh] overflow-y-auto px-4 py-3.5">
                {!hasQuery ? (
                  <div className="space-y-3">
                    {recentSearches.length > 0 && (
                      <div>
                        <div className="mb-1.5 flex items-center justify-between">
                          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-secondary)]">
                            <Clock className="h-3 w-3" />
                            Recent Searches
                          </span>
                          <button
                            type="button"
                            onClick={clearRecentSearches}
                            className="cursor-pointer font-mono text-[10px] font-semibold text-[var(--torch-blue)] transition hover:opacity-80"
                          >
                            Clear all
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => setDesktopSearchQuery(term)}
                              style={{ backgroundColor: "var(--lab-tile-bg)" }}
                              className="cursor-pointer rounded-lg border border-[var(--border-glass-strong)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-primary)] transition hover:border-[var(--torch-blue)] active:scale-95"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div>
                      <span className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-secondary)]">
                        Quick Keywords
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SUGGESTED_KEYWORDS.map((kw) => (
                          <button
                            key={kw}
                            type="button"
                            onClick={() => {
                              setDesktopSearchQuery(kw);
                              addRecentSearch(kw);
                            }}
                            style={{ backgroundColor: "var(--lab-tile-bg)" }}
                            className="cursor-pointer rounded-lg border border-[var(--border-glass)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-secondary)] transition hover:border-[var(--border-glass-strong)] hover:text-[var(--fg-primary)] active:scale-95"
                          >
                            {kw}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : visibleResults.length > 0 ? (
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--fg-secondary)]">
                        {liveResults.length} match{liveResults.length === 1 ? "" : "es"} across site
                      </p>
                      <span className="font-mono text-[10px] text-[var(--fg-muted)]">
                        ↑↓ navigate · Enter open
                      </span>
                    </div>
                    <div role="listbox" aria-label="Search suggestions" className="grid gap-1.5 sm:grid-cols-2">
                      {visibleResults.map((entry, idx) => {
                        const isSelected = idx === selectedResultIdx;
                        return (
                          <button
                            key={entry.id}
                            ref={(el) => {
                              resultButtonRefs.current[idx] = el;
                            }}
                            type="button"
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => handleSelectResult(entry)}
                            style={
                              isSelected
                                ? {
                                    backgroundColor:
                                      theme === "light" ? "#eef7fd" : "#11202b",
                                    borderColor: "var(--torch-blue)",
                                  }
                                : { backgroundColor: "var(--lab-tile-bg)" }
                            }
                            className={cn(
                              "flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border px-3 py-2 text-left transition-colors duration-150 active:scale-[0.99]",
                              !isSelected &&
                                "border-[var(--border-glass)] hover:border-[var(--torch-blue)]"
                            )}
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-1.5">
                                <span
                                  style={
                                    isSelected
                                      ? { color: theme === "light" ? "#0369a1" : "#38bdf8" }
                                      : undefined
                                  }
                                  className={cn(
                                    "truncate font-sans text-xs font-semibold transition-colors",
                                    !isSelected && "text-[var(--fg-primary)]"
                                  )}
                                >
                                  {entry.title}
                                </span>
                                <span className="shrink-0 rounded bg-[var(--surface-inset-strong)] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[var(--fg-secondary)]">
                                  {entry.category}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate font-mono text-[10.5px] text-[var(--fg-secondary)]">
                                {entry.subtitle}
                              </p>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--torch-blue)]" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="py-2 text-center font-mono text-xs text-[var(--fg-secondary)]">
                    No exact match for &ldquo;{desktopSearchQuery.trim()}&rdquo; — try TatvaX,
                    Virpn, Python, FastAPI, AI Lab, or Resume.
                  </p>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </div>
  );
}
