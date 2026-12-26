"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Clock,
  Cpu,
  FileText,
  GraduationCap,
  Home,
  Layers,
  Mail,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { PROFILE, PROJECTS } from "@/data/profile";
import { searchSiteEntries, type SearchEntry } from "@/data/searchIndex";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";
import { cn } from "@/lib/utils";

const HOME_SECTIONS = [
  { id: "manifesto", code: "00", label: "Home", dockLabel: "Home", icon: Home },
  { id: "projects", code: "01", label: "Projects", dockLabel: "Projects", icon: Layers },
  { id: "lab", code: "02", label: "AI Lab", dockLabel: "AI Lab", icon: BrainCircuit },
  { id: "stack", code: "03", label: "Stack", dockLabel: "Stack", icon: Cpu },
  { id: "journey", code: "04", label: "Experience", dockLabel: "Work", icon: Briefcase },
  { id: "education", code: "05", label: "Education", dockLabel: "Education", icon: GraduationCap },
  { id: "contact", code: "06", label: "Contact", dockLabel: "Email", icon: Mail },
] as const;

type SectionId = (typeof HOME_SECTIONS)[number]["id"];

const SUGGESTED_KEYWORDS = ["TatvaX", "Virpn", "SCAI", "Python", "FastAPI", "Hackathon", "Resume"];

export function MobileQuickBar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    mobileDrawerOpen,
    setMobileDrawerOpen,
    mobileSearchOpen,
    setMobileSearchOpen,
    mobileSearchQuery,
    setMobileSearchQuery,
    recentSearches,
    addRecentSearch,
    clearRecentSearches,
  } = useStudioUI();

  const [activeSection, setActiveSection] = useState<SectionId>("manifesto");
  const [dockPressedFlash, setDockPressedFlash] = useState<{ id: SectionId; seq: number } | null>(
    null
  );
  const [istTime, setIstTime] = useState("--:-- IST");
  const [statusFlipped, setStatusFlipped] = useState(false);
  const [langFlipped, setLangFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const scrollBarRef = useRef<HTMLDivElement | null>(null);
  const statusFlipTimerRef = useRef<number | null>(null);
  const langFlipTimerRef = useRef<number | null>(null);
  const dockFlashSeqRef = useRef(0);
  const dockFlashTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (statusFlipTimerRef.current) window.clearTimeout(statusFlipTimerRef.current);
      if (langFlipTimerRef.current) window.clearTimeout(langFlipTimerRef.current);
      if (dockFlashTimerRef.current !== null) window.clearTimeout(dockFlashTimerRef.current);
    };
  }, []);

  function triggerDockButtonFlash(sectionId: SectionId) {
    if (dockFlashTimerRef.current !== null) {
      window.clearTimeout(dockFlashTimerRef.current);
    }
    dockFlashSeqRef.current += 1;
    setDockPressedFlash({ id: sectionId, seq: dockFlashSeqRef.current });
    dockFlashTimerRef.current = window.setTimeout(() => {
      setDockPressedFlash(null);
      dockFlashTimerRef.current = null;
    }, 620);
  }

  function toggleStatusCard() {
    if (statusFlipTimerRef.current) {
      window.clearTimeout(statusFlipTimerRef.current);
      statusFlipTimerRef.current = null;
    }
    setStatusFlipped((prev) => {
      const next = !prev;
      if (next) {
        statusFlipTimerRef.current = window.setTimeout(() => {
          setStatusFlipped(false);
          statusFlipTimerRef.current = null;
        }, 4000);
      }
      return next;
    });
  }

  function toggleLangCard() {
    if (langFlipTimerRef.current) {
      window.clearTimeout(langFlipTimerRef.current);
      langFlipTimerRef.current = null;
    }
    setLangFlipped((prev) => {
      const next = !prev;
      if (next) {
        langFlipTimerRef.current = window.setTimeout(() => {
          setLangFlipped(false);
          langFlipTimerRef.current = null;
        }, 4000);
      }
      return next;
    });
  }
  // Keep clicked section locked until the user manually scrolls (wheel/touchmove)
  const lockedByClickRef = useRef<boolean>(false);
  const flashCleanupRef = useRef<(() => void) | null>(null);
  // Remember floating-dock target when jumping from a subpage (/work/*, /resume, etc.) to "/"
  const pendingFlashSectionRef = useRef<SectionId | null>(null);

  useEffect(() => {
    return () => {
      flashCleanupRef.current?.();
    };
  }, []);

  function triggerGlassBlueFlash(sectionId: SectionId) {
    // Cancel any previously pending scroll-end flash
    flashCleanupRef.current?.();
    flashCleanupRef.current = null;

    let fired = false;
    let idleTimer = 0;
    let endTimer = 0;

    const detachScrollListeners = () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
    };

    const runFlash = () => {
      if (fired) return;
      fired = true;
      window.clearTimeout(idleTimer);
      detachScrollListeners();

      const target = document.getElementById(sectionId);
      if (!target) return;
      target.classList.remove("glass-blue-flash");
      void target.offsetWidth; // Force reflow so re-tapping same section replays cleanly
      target.classList.add("glass-blue-flash");

      endTimer = window.setTimeout(() => {
        target.classList.remove("glass-blue-flash");
      }, 1250);
    };

    const onScroll = () => {
      window.clearTimeout(idleTimer);
      idleTimer = window.setTimeout(runFlash, 110);
    };

    const onScrollEnd = () => {
      runFlash();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { once: true });

    // If already at the target section (no scroll events fire), trigger right after brief settle
    idleTimer = window.setTimeout(runFlash, 180);

    flashCleanupRef.current = () => {
      window.clearTimeout(idleTimer);
      window.clearTimeout(endTimer);
      detachScrollListeners();
    };
  }

  const liveResults = useMemo(
    () => (mobileSearchOpen ? searchSiteEntries(mobileSearchQuery) : []),
    [mobileSearchOpen, mobileSearchQuery]
  );

  // Close drawer on route change & fulfill any cross-page floating-dock jump + blue glass flash
  useEffect(() => {
    setMobileDrawerOpen(false);

    if (pathname !== "/" || !pendingFlashSectionRef.current) return;
    const targetId = pendingFlashSectionRef.current;
    pendingFlashSectionRef.current = null;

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

      lockedByClickRef.current = true;
      setActiveSection(targetId);

      if (targetId === "manifesto") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }

      triggerGlassBlueFlash(targetId);
    };

    // Wait 1 paint frame for the new homepage DOM & layout to settle before scrolling/flashing
    rafId = window.requestAnimationFrame(locateAndFlash);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, setMobileDrawerOpen]);

  // Auto-exit mobile search & drawer if viewport expands to desktop (lg+)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (mq.matches) {
        setMobileSearchOpen(false);
        setMobileSearchQuery("");
        setMobileDrawerOpen(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [setMobileSearchOpen, setMobileSearchQuery, setMobileDrawerOpen]);

  // Auto-focus inline search input when search opens
  useEffect(() => {
    if (mobileSearchOpen) {
      const id = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return () => window.clearTimeout(id);
    }
  }, [mobileSearchOpen]);

  // Escape exits inline search mode
  useEffect(() => {
    if (!mobileSearchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileSearchQuery("");
        setMobileSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileSearchOpen, setMobileSearchOpen, setMobileSearchQuery]);

  // Live Bengaluru IST clock — only ticks while side drawer is actually open
  useEffect(() => {
    if (!mobileDrawerOpen) return;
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
  }, [mobileDrawerOpen]);

  // Zero-re-render GPU scroll progress hairline (mobile < 1024px only; direct DOM transform via rAF)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    let rafId = 0;
    let listening = false;

    const writeProgress = () => {
      rafId = 0;
      const bar = scrollBarRef.current;
      if (!bar) return;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(writeProgress);
      }
    };

    const start = () => {
      if (listening) return;
      writeProgress();
      window.addEventListener("scroll", onScrollOrResize, { passive: true });
      window.addEventListener("resize", onScrollOrResize, { passive: true });
      listening = true;
    };

    const stop = () => {
      if (!listening) return;
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      listening = false;
    };

    const sync = () => {
      if (mq.matches) start();
      else stop();
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
  }, [pathname]);

  // Mobile-only scroll-spy for home page sections (< 1024px only)
  useEffect(() => {
    if (pathname !== "/") return;
    const mq = window.matchMedia("(max-width: 1023px)");
    let observer: IntersectionObserver | null = null;
    let listening = false;

    const releaseClickLock = () => {
      lockedByClickRef.current = false;
    };

    const start = () => {
      if (listening) return;
      const elements = HOME_SECTIONS.map((s) => document.getElementById(s.id)).filter(
        (el): el is HTMLElement => Boolean(el)
      );
      if (elements.length === 0) return;

      observer = new IntersectionObserver(
        (entries) => {
          if (lockedByClickRef.current) return;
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

      elements.forEach((el) => observer!.observe(el));
      window.addEventListener("wheel", releaseClickLock, { passive: true });
      window.addEventListener("touchmove", releaseClickLock, { passive: true });
      listening = true;
    };

    const stop = () => {
      if (!listening) return;
      observer?.disconnect();
      observer = null;
      window.removeEventListener("wheel", releaseClickLock);
      window.removeEventListener("touchmove", releaseClickLock);
      listening = false;
    };

    const sync = () => {
      if (mq.matches) start();
      else stop();
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      stop();
    };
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

  function jumpToSection(sectionId: SectionId) {
    setMobileDrawerOpen(false);
    triggerDockButtonFlash(sectionId);
    lockedByClickRef.current = true;
    setActiveSection(sectionId);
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
    pendingFlashSectionRef.current = sectionId;
    router.push(sectionId === "manifesto" ? "/" : `/#${sectionId}`);
  }

  function openMobileSearch() {
    setMobileDrawerOpen(false);
    setMobileSearchOpen(true);
  }

  function closeMobileSearch() {
    setMobileSearchQuery("");
    setMobileSearchOpen(false);
  }

  function handleSelectResult(entry: SearchEntry) {
    if (mobileSearchQuery.trim()) {
      addRecentSearch(mobileSearchQuery.trim());
    }
    setMobileSearchOpen(false);
    setMobileSearchQuery("");

    if (entry.href && (!entry.sectionId || pathname !== "/")) {
      router.push(entry.href);
      return;
    }
    if (entry.sectionId) {
      if (pathname === "/") {
        window.setTimeout(() => {
          document.getElementById(entry.sectionId!)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 60);
      } else {
        router.push(`/#${entry.sectionId}`);
      }
      return;
    }
    if (entry.href) {
      router.push(entry.href);
    }
  }

  const hasQuery = mobileSearchQuery.trim().length > 0;

  return (
    <>
      {/* 1. FIXED FROSTED-GLASS MOBILE TOP PANEL
          Default: [Menu] [PINGAKSH GAUR] ......... [Search | Theme] (NO Particles button on Phone!)
          Search Active: All top elements vanish, Search icon glides to very left edge, live input + right-edge clear X */}
      <header
        aria-label="Mobile top bar"
        style={{
          paddingTop: "env(safe-area-inset-top)",
          background:
            theme === "light"
              ? "linear-gradient(180deg, rgba(255,255,255,0.9) 0%, rgba(240,243,248,0.84) 100%)"
              : "linear-gradient(180deg, rgba(16,17,22,0.92) 0%, rgba(10,11,15,0.86) 100%)",
          backdropFilter: "blur(14px) saturate(125%)",
          WebkitBackdropFilter: "blur(14px) saturate(125%)",
        }}
        className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-glass-strong)] [contain:layout_style] lg:hidden"
      >
        <div className="mx-auto flex h-14 max-w-[720px] items-center justify-between gap-2 px-3.5">
          {!mobileSearchOpen ? (
            <>
              {/* Left: Borderless Menu Button + Full Name */}
              <motion.div
                key="top-left-default"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="flex min-w-0 items-center gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(!mobileDrawerOpen)}
                  aria-expanded={mobileDrawerOpen}
                  aria-label={
                    mobileDrawerOpen ? "Close profile side panel" : "Open profile side panel"
                  }
                  className="flex h-9 w-8 shrink-0 items-center justify-center bg-transparent text-[var(--fg-primary)] transition active:scale-90"
                >
                  {mobileDrawerOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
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
                  className="truncate font-display text-sm font-extrabold tracking-tight text-[var(--fg-primary)]"
                >
                  PINGAKSH GAUR
                </Link>
              </motion.div>

              {/* Right Edge: 2-Button Joined Capsule [Search] | [Theme] (Particles removed on Phone) */}
              <motion.div
                key="top-right-default"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.18 }}
                className="grid shrink-0 grid-cols-2 divide-x divide-[var(--border-glass-strong)] overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)]"
              >
                <button
                  type="button"
                  onClick={openMobileSearch}
                  title="Search portfolio"
                  aria-label="Search portfolio"
                  className="flex h-9 w-9 items-center justify-center text-[var(--fg-primary)] transition active:scale-95"
                >
                  <motion.span
                    layoutId="mobile-search-icon"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="flex items-center justify-center"
                  >
                    <Search className="h-3.5 w-3.5" />
                  </motion.span>
                </button>

                <button
                  type="button"
                  onClick={(e) => toggleTheme(e)}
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
              </motion.div>
            </>
          ) : (
            /* ACTIVE INLINE SEARCH BAR: Search icon travels to the very left edge + live input + right-edge Clear/Exit */
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (mobileSearchQuery.trim()) {
                  addRecentSearch(mobileSearchQuery.trim());
                }
              }}
              className="flex w-full items-center gap-2.5"
            >
              <motion.span
                layoutId="mobile-search-icon"
                transition={{ type: "spring", stiffness: 360, damping: 30 }}
                className="flex h-8 w-6 shrink-0 items-center justify-center text-[var(--torch-blue)]"
              >
                <Search className="h-4 w-4" />
              </motion.span>

              <motion.input
                ref={searchInputRef}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.18, delay: 0.05 }}
                type="search"
                value={mobileSearchQuery}
                onChange={(e) => setMobileSearchQuery(e.target.value)}
                placeholder="Search skills, projects, tools, anything..."
                aria-label="Search every keyword in portfolio"
                className="w-full bg-transparent font-sans text-sm text-[var(--fg-primary)] placeholder:text-[var(--fg-muted)] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />

              {/* Very Right Edge: Cross button clears everything in one go when typing; exits search when empty */}
              <div className="flex shrink-0 items-center gap-1.5">
                {hasQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileSearchQuery("");
                      searchInputRef.current?.focus();
                    }}
                    aria-label="Clear search text"
                    className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-inset-strong)] text-[var(--fg-primary)] transition active:scale-90"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeMobileSearch}
                  aria-label="Close search bar"
                  className="px-1 font-mono text-[11px] font-medium text-[var(--fg-secondary)] transition active:opacity-70"
                >
                  Done
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Live Scroll Progress Torch Hairline (GPU scaleX, zero React re-renders) */}
        <div className="h-[2px] w-full overflow-hidden bg-transparent">
          <div
            ref={scrollBarRef}
            style={{
              transform: "scaleX(0)",
              transformOrigin: "left center",
              backgroundColor: "var(--torch-blue)",
              boxShadow: "var(--torch-glow)",
            }}
            className="h-full w-full will-change-transform"
          />
        </div>

        {/* INLINE FOREGROUND SEARCH RIBBON (No floating card — directly attached under top bar)
            Shows Recent History + Clear All when empty, and Live Cross-Site Matches when typing */}
        <AnimatePresence>
          {mobileSearchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="overflow-hidden border-t border-[var(--border-glass)]"
            >
              <div className="no-scrollbar max-h-[42vh] overflow-y-auto px-3.5 py-3">
                {!hasQuery ? (
                  <div className="space-y-3">
                    {/* Recent Search History with Clear All */}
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
                            className="font-mono text-[10px] font-semibold text-[var(--torch-blue)] transition active:opacity-70"
                          >
                            Clear all
                          </button>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {recentSearches.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => setMobileSearchQuery(term)}
                              style={{ backgroundColor: "var(--lab-tile-bg)" }}
                              className="rounded-lg border border-[var(--border-glass-strong)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-primary)] transition active:scale-95"
                            >
                              {term}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Quick Try Keywords */}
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
                              setMobileSearchQuery(kw);
                              addRecentSearch(kw);
                            }}
                            style={{ backgroundColor: "var(--lab-tile-bg)" }}
                            className="rounded-lg border border-[var(--border-glass)] px-2.5 py-1 font-mono text-[11px] text-[var(--fg-secondary)] transition active:scale-95"
                          >
                            {kw}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-[var(--fg-secondary)]">
                      <span>
                        {liveResults.length} {liveResults.length === 1 ? "match" : "matches"} across
                        site
                      </span>
                      {pathname === "/" && (
                        <span className="text-[var(--torch-blue)]">Filtering live below</span>
                      )}
                    </div>

                    {liveResults.length > 0 ? (
                      <div className="space-y-1.5">
                        {liveResults.slice(0, 6).map((entry) => (
                          <button
                            key={entry.id}
                            type="button"
                            onClick={() => handleSelectResult(entry)}
                            style={{ backgroundColor: "var(--lab-tile-bg)" }}
                            className="flex w-full items-center justify-between gap-2.5 rounded-xl border border-[var(--border-glass)] px-3 py-2 text-left transition active:scale-[0.99]"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2">
                                <span className="truncate font-mono text-xs font-semibold text-[var(--fg-primary)]">
                                  {entry.title}
                                </span>
                                <span className="shrink-0 rounded border border-[var(--border-glass)] px-1.5 py-0.5 font-mono text-[9px] uppercase text-[var(--fg-secondary)]">
                                  {entry.category}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-[11px] text-[var(--fg-muted)]">
                                {entry.subtitle}
                              </p>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--torch-blue)]" />
                          </button>
                        ))}
                      </div>
                    ) : (
                      <p className="py-2 font-mono text-xs text-[var(--fg-muted)]">
                        No matches found for &ldquo;{mobileSearchQuery}&rdquo;.
                      </p>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. LEFT SLIDE-OUT FROSTED-GLASS PROFILE SIDE PANEL
          Zero scrollbar (.no-scrollbar), swipe-left-to-close, CASE STUDIES renamed to PROJECTS */}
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

            {/* Left Slide-Out Thick Frosted Glass Drawer (No visible scrollbar + swipe-left-to-close) */}
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0.35, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -70 || info.velocity.x < -300) {
                  setMobileDrawerOpen(false);
                }
              }}
              style={{
                background:
                  theme === "light"
                    ? "linear-gradient(150deg, rgba(255,255,255,0.92) 0%, rgba(238,242,248,0.88) 100%)"
                    : "linear-gradient(150deg, rgba(20,22,28,0.94) 0%, rgba(10,11,15,0.96) 100%)",
                backdropFilter: "blur(36px) saturate(145%)",
                WebkitBackdropFilter: "blur(36px) saturate(145%)",
              }}
              className="liquid-glass no-scrollbar fixed inset-y-0 left-0 flex w-[86vw] max-w-[330px] flex-col justify-between overflow-y-auto border-r border-[var(--border-glass-strong)] p-4 shadow-2xl"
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

              <div className="relative z-10 space-y-3.5">
                {/* Drawer Telemetry Top Row */}
                <div className="flex items-center justify-between border-b border-[var(--border-glass)] pb-2.5 font-mono text-[10.5px] text-[var(--fg-muted)]">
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
                    className="flex h-7 w-7 items-center justify-center bg-transparent text-[var(--fg-primary)] transition active:scale-90"
                  >
                    <X className="h-4.5 w-4.5" />
                  </button>
                </div>

                {/* Large Full-Width Portrait */}
                <div
                  onContextMenu={(e) => e.preventDefault()}
                  className="relative aspect-[4/4.2] w-full select-none overflow-hidden rounded-2xl border border-[var(--border-glass-strong)] bg-[var(--surface-inset)]"
                >
                  {!imgError ? (
                    <img
                      src={PROFILE.photo.src}
                      alt={PROFILE.photo.alt}
                      decoding="async"
                      draggable={false}
                      onError={() => setImgError(true)}
                      className="pointer-events-none h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-[var(--fg-primary)]">
                      {PROFILE.initials}
                    </div>
                  )}
                  <div
                    onContextMenu={(e) => e.preventDefault()}
                    className={cn(
                      "absolute inset-0 bg-gradient-to-t via-transparent to-transparent",
                      theme === "light" ? "from-black/15" : "from-black/45"
                    )}
                  />
                </div>

                {/* Identity Name + Role Tagline */}
                <div>
                  <h2 className="font-display text-xl leading-tight font-extrabold tracking-tight text-[var(--fg-primary)]">
                    PINGAKSH GAUR
                  </h2>
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--fg-secondary)]">
                    AI Systems · Software Dev · Product
                  </p>
                </div>

                {/* STATUS & LANGUAGES Interactive 3D-Flip Cards (auto-flip back after 4s; zero resting 3D-layer text blur) */}
                <div className="grid grid-cols-2 gap-2">
                  {/* Status Flip Card */}
                  <button
                    type="button"
                    onClick={toggleStatusCard}
                    aria-pressed={statusFlipped}
                    className="h-[56px] w-full cursor-pointer text-left focus:outline-none"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {!statusFlipped ? (
                        <motion.div
                          key="status-front"
                          initial={{ rotateY: -90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: 90, opacity: 0 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className={cn(
                            "flex h-full w-full flex-col justify-center rounded-xl border px-3 py-2",
                            theme === "light"
                              ? "border-emerald-400/75 bg-emerald-100"
                              : "border-emerald-500/45 bg-emerald-950/90"
                          )}
                        >
                          <span
                            className={cn(
                              "flex items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider",
                              theme === "light" ? "text-emerald-700" : "text-emerald-300"
                            )}
                          >
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                              <span
                                className={cn(
                                  "relative inline-flex h-1.5 w-1.5 rounded-full",
                                  theme === "light" ? "bg-emerald-600" : "bg-emerald-400"
                                )}
                              />
                            </span>
                            Status
                          </span>
                          <strong
                            className={cn(
                              "mt-0.5 block text-xs font-semibold",
                              theme === "light" ? "text-emerald-900" : "text-emerald-200"
                            )}
                          >
                            Open to Work
                          </strong>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="status-back"
                          initial={{ rotateY: -90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: 90, opacity: 0 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          className={cn(
                            "flex h-full w-full flex-col justify-center rounded-xl border px-3 py-2",
                            theme === "light"
                              ? "border-emerald-500/80 bg-emerald-100"
                              : "border-emerald-400/55 bg-emerald-950/95"
                          )}
                        >
                          <span
                            className={cn(
                              "flex items-center gap-1.5 font-mono text-[9.5px] font-semibold uppercase tracking-wider",
                              theme === "light" ? "text-emerald-700" : "text-emerald-300"
                            )}
                          >
                            <span
                              className={cn(
                                "inline-flex h-1.5 w-1.5 rounded-full",
                                theme === "light" ? "bg-emerald-600" : "bg-emerald-400"
                              )}
                            />
                            Status
                          </span>
                          <strong
                            className={cn(
                              "mt-0.5 block whitespace-nowrap text-xs font-semibold",
                              theme === "light" ? "text-emerald-900" : "text-emerald-200"
                            )}
                          >
                            After Dec 2026
                          </strong>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>

                  {/* Languages Flip Card */}
                  <button
                    type="button"
                    onClick={toggleLangCard}
                    aria-pressed={langFlipped}
                    className="h-[56px] w-full cursor-pointer text-left focus:outline-none"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {!langFlipped ? (
                        <motion.div
                          key="lang-front"
                          initial={{ rotateY: -90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: 90, opacity: 0 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          style={{ backgroundColor: "var(--lab-tile-bg)" }}
                          className="flex h-full w-full flex-col justify-center rounded-xl border border-[var(--border-glass-strong)]/60 px-3 py-2"
                        >
                          <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[var(--fg-secondary)]">
                            Languages
                          </span>
                          <strong className="mt-0.5 block whitespace-nowrap text-[11.5px] font-semibold text-[var(--fg-primary)]">
                            English · Hindi
                          </strong>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="lang-back"
                          initial={{ rotateY: -90, opacity: 0 }}
                          animate={{ rotateY: 0, opacity: 1 }}
                          exit={{ rotateY: 90, opacity: 0 }}
                          transition={{ duration: 0.16, ease: "easeOut" }}
                          style={{ backgroundColor: "var(--lab-tile-bg)" }}
                          className="flex h-full w-full flex-col justify-center rounded-xl border border-[var(--border-glass-strong)] px-3 py-2"
                        >
                          <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[var(--fg-secondary)]">
                            Languages
                          </span>
                          <strong className="mt-0.5 block whitespace-nowrap text-[11.5px] font-semibold text-[var(--fg-primary)]">
                            Proficient · Native
                          </strong>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>

                {/* Official Brand GitHub & LinkedIn 3D Buttons */}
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
                  className="btn-3d-raised flex w-full items-center justify-between gap-2.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--accent-solid-bg)] px-3.5 py-2.5 text-left font-mono text-xs font-semibold text-[var(--accent-solid-fg)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span>View Resume</span>
                  </span>
                  {pathname === "/resume" && (
                    <span
                      style={{
                        backgroundColor: "var(--torch-blue)",
                        boxShadow: "var(--torch-glow)",
                      }}
                      className="h-2 w-2 rounded-full"
                    />
                  )}
                </Link>

                {/* Section Navigation Grid */}
                <div className="border-t border-[var(--border-glass)] pt-3">
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-secondary)]">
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
                          <span className="truncate">
                            <span className="mr-1.5 text-[9.5px] text-[var(--fg-muted)]">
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
                              className="h-1.5 w-1.5 shrink-0 rounded-full"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Direct Projects (renamed from CASE STUDIES) */}
                <div className="border-t border-[var(--border-glass)] pt-3">
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-secondary)]">
                    Projects
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {PROJECTS.map((proj) => {
                      const isCurrentCase = pathname === `/work/${proj.slug}`;
                      return (
                        <Link
                          key={proj.slug}
                          href={`/work/${proj.slug}`}
                          onClick={() => setMobileDrawerOpen(false)}
                          style={{ backgroundColor: "var(--lab-tile-bg)" }}
                          className={cn(
                            "flex items-center justify-between gap-1 rounded-xl border px-2 py-2 font-mono text-[10.5px] transition hover:text-[var(--fg-primary)]",
                            isCurrentCase
                              ? "border-[var(--border-glass-strong)] font-semibold text-[var(--fg-primary)]"
                              : "border-[var(--border-glass)] text-[var(--fg-secondary)]"
                          )}
                        >
                          <span className="inline-flex min-w-0 items-center gap-1 truncate">
                            {isCurrentCase && (
                              <span
                                style={{
                                  backgroundColor: "var(--torch-blue)",
                                  boxShadow: "var(--torch-glow)",
                                }}
                                className="h-1.5 w-1.5 shrink-0 rounded-full"
                              />
                            )}
                            <span className="truncate">{proj.shortTitle}</span>
                          </span>
                          <ArrowUpRight className="h-3 w-3 shrink-0 opacity-70" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <p className="relative z-10 mt-4 border-t border-[var(--border-glass)] pt-2.5 font-mono text-[10px] leading-relaxed text-[var(--fg-secondary)]">
                © 2026 Pingaksh Gaur
              </p>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* 3. FLOATING THICK-GLASS 7-SECTION BOTTOM DOCK (Phone < lg ONLY)
          Progressive feathered blur + fade beneath dock; dark-blue glow (Light) / light-blue glow (Dark) on active icon */}
      <AnimatePresence>
        {!mobileDrawerOpen && !mobileSearchOpen && (
          <>
            {/* Natural feathered blur + gradient vignette fading out content scrolling underneath */}
            <div
              aria-hidden="true"
              style={{
                background:
                  theme === "light"
                    ? "linear-gradient(to top, rgba(220,224,231,0.92) 0%, rgba(220,224,231,0.58) 48%, rgba(220,224,231,0) 100%)"
                    : "linear-gradient(to top, rgba(7,7,8,0.94) 0%, rgba(7,7,8,0.62) 48%, rgba(7,7,8,0) 100%)",
                backdropFilter: "blur(8px)",
                WebkitBackdropFilter: "blur(8px)",
                maskImage: "linear-gradient(to top, black 46%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to top, black 46%, transparent 100%)",
              }}
              className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-28 lg:hidden"
            />

            <motion.nav
              aria-label="Portfolio sections dock"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              style={{
                bottom: "max(0.75rem, env(safe-area-inset-bottom))",
              }}
              className="pointer-events-none fixed inset-x-0 z-40 flex justify-center px-3 lg:hidden"
            >
              <div
                style={{
                  backdropFilter: "blur(14px) saturate(125%)",
                  WebkitBackdropFilter: "blur(14px) saturate(125%)",
                  boxShadow:
                    theme === "light"
                      ? "inset 0 1.5px 0 0 rgba(255,255,255,0.95), inset 0 -2px 0 0 rgba(15,23,42,0.12), 0 14px 34px -6px rgba(15,23,42,0.28), 0 4px 12px -2px rgba(15,23,42,0.16)"
                      : "inset 0 1.5px 0 0 rgba(255,255,255,0.42), inset 0 -2px 0 0 rgba(255,255,255,0.12), 0 18px 40px -6px rgba(0,0,0,0.85), 0 4px 14px -2px rgba(0,0,0,0.65)",
                }}
                className="liquid-glass pointer-events-auto relative grid w-full max-w-[440px] grid-cols-7 items-center overflow-hidden rounded-[22px] px-1.5 py-2 [contain:layout_style]"
              >
                {HOME_SECTIONS.map((sec) => {
                  const Icon = sec.icon;
                  const isFlashing = dockPressedFlash?.id === sec.id;

                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => jumpToSection(sec.id)}
                      className="group relative z-10 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl py-1 select-none focus:outline-none"
                    >
                      {/* Transient Press-Flash Blue Glass Glowbox (springs in on tap, then fades cleanly away) */}
                      <AnimatePresence>
                        {isFlashing && (
                          <motion.span
                            key={dockPressedFlash.seq}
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
                                  ? "inset 0 1px 0 rgba(255,255,255,0.85), 0 0 16px 0 rgba(2,132,199,0.34)"
                                  : "inset 0 1px 0 rgba(186,230,253,0.45), 0 0 20px 0 rgba(56,189,248,0.52)",
                            }}
                            className="pointer-events-none absolute -inset-y-0.5 inset-x-0 z-20 rounded-2xl"
                          />
                        )}
                      </AnimatePresence>

                      {/* Static Icon — crisp blue tint during flash, smoothly fades back to monochrome */}
                      <span
                        style={
                          isFlashing
                            ? {
                                color: theme === "light" ? "#0369a1" : "#38bdf8",
                              }
                            : undefined
                        }
                        className={cn(
                          "relative z-10 flex items-center justify-center transition-colors duration-500",
                          !isFlashing && "text-[var(--fg-secondary)] opacity-80 group-hover:opacity-100"
                        )}
                      >
                        <Icon className="h-[19px] w-[19px]" strokeWidth={isFlashing ? 2.1 : 1.85} />
                      </span>

                      {/* Small Crisp Label */}
                      <span
                        style={
                          isFlashing
                            ? {
                                color: theme === "light" ? "#0369a1" : "#7dd3fc",
                                textShadow:
                                  theme === "light"
                                    ? "0 0 8px rgba(2, 132, 199, 0.35)"
                                    : "0 0 8px rgba(56, 189, 248, 0.65)",
                              }
                            : undefined
                        }
                        className={cn(
                          "relative z-10 pb-0.5 font-sans text-[8.5px] leading-none tracking-tight transition-colors duration-500",
                          isFlashing ? "font-bold" : "font-medium text-[var(--fg-secondary)]"
                        )}
                      >
                        {sec.dockLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
