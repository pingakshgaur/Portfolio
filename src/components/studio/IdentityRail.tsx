"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { FileText } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { GitHubMark, LinkedInMark } from "@/components/ui/BrandIcons";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

export function IdentityRail() {
  const { theme } = useStudioUI();
  const [istTime, setIstTime] = useState("--:--:-- IST");
  const [imgError, setImgError] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [statusHovered, setStatusHovered] = useState(false);
  const [langHovered, setLangHovered] = useState(false);

  // Desktop-only Bengaluru IST clock + portrait mount guard — never runs on phones (< 1024px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const formatter = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    let timer: ReturnType<typeof setInterval> | null = null;

    const updateClock = () => {
      if (!document.hidden) {
        setIstTime(`${formatter.format(new Date())} IST`);
      }
    };

    const sync = () => {
      setIsDesktop(mq.matches);
      if (mq.matches && !timer) {
        updateClock();
        timer = setInterval(updateClock, 1000);
      } else if (!mq.matches && timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    sync();
    mq.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      if (timer) clearInterval(timer);
    };
  }, []);

  return (
    <motion.aside
      initial={{ opacity: 0, x: -16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ type: "spring", stiffness: 160, damping: 22 }}
      style={{
        background:
          theme === "light"
            ? "linear-gradient(140deg, rgba(255, 255, 255, 0.76) 0%, rgba(244, 246, 250, 0.66) 50%, rgba(226, 231, 240, 0.72) 100%)"
            : "linear-gradient(140deg, rgba(255, 255, 255, 0.14) 0%, rgba(22, 24, 30, 0.62) 42%, rgba(12, 13, 17, 0.74) 100%)",
        backdropFilter: "blur(38px) saturate(145%)",
        WebkitBackdropFilter: "blur(38px) saturate(145%)",
      }}
      className="liquid-glass relative hidden flex-col gap-3.5 overflow-hidden rounded-[22px] p-4 sm:p-5 lg:sticky lg:top-8 lg:flex lg:h-[calc(100vh-4rem)] lg:justify-between lg:gap-4"
    >
      {/* Dotted-grid surface overlay (10% opacity, softly blurred etched glass, equal 16px x 16px dot spacing) */}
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

      {/* Live Bengaluru Telemetry */}
      <div className="relative z-10 flex items-center justify-between border-b border-[var(--border-glass)] pb-3 font-mono text-[11px] text-[var(--fg-muted)]">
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
          BENGALURU, IN
        </span>
        <span>{istTime}</span>
      </div>

      {/* Portrait (protected from right-click/drag, smoothly pans toward face on hover) */}
      <div
        onContextMenu={(e) => e.preventDefault()}
        className="group relative z-10 aspect-square w-full select-none overflow-hidden rounded-2xl border border-[var(--border-glass)] bg-[var(--surface-inset)] lg:aspect-auto lg:min-h-[180px] lg:flex-1"
      >
        {!imgError && isDesktop ? (
          <img
            src={PROFILE.photo.src}
            alt={PROFILE.photo.alt}
            fetchPriority="high"
            decoding="async"
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
            onError={() => setImgError(true)}
            className="pointer-events-none h-full w-full origin-[50%_26%] object-cover object-center transition-transform duration-700 ease-out group-hover:translate-y-[3%] group-hover:scale-[1.14]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-4xl font-bold text-[var(--fg-primary)]">
            {PROFILE.initials}
          </div>
        )}
        <div
          onContextMenu={(e) => e.preventDefault()}
          className={cn(
            "absolute inset-0 z-10 bg-gradient-to-t via-transparent to-transparent",
            theme === "light" ? "from-black/20" : "from-black/55"
          )}
        />
      </div>

      {/* Identity (Theme & Particles live exclusively on the top panel right edge) */}
      <div className="relative z-10">
        <h1 className="font-display text-2xl leading-[1.08] font-extrabold tracking-tight text-[var(--fg-primary)]">
          PINGAKSH
          <br />
          GAUR
        </h1>

        <p className="mt-1.5 font-mono text-[11.5px] text-[var(--fg-muted)]">
          AI Systems · Software Dev · Product
        </p>
      </div>

      {/* Status & Languages Hover-Flip Cards (Exact phone style & flip physics; triggers on cursor hover) */}
      <div className="relative z-10 grid grid-cols-2 gap-2 select-none">
        {/* Status Hover-Flip Card */}
        <div
          onMouseEnter={() => setStatusHovered(true)}
          onMouseLeave={() => setStatusHovered(false)}
          className="h-[56px] w-full cursor-default"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!statusHovered ? (
              <motion.div
                key="pc-status-front"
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
                    "mt-0.5 block whitespace-nowrap text-xs font-semibold",
                    theme === "light" ? "text-emerald-900" : "text-emerald-200"
                  )}
                >
                  Open to Work
                </strong>
              </motion.div>
            ) : (
              <motion.div
                key="pc-status-back"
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
        </div>

        {/* Languages Hover-Flip Card */}
        <div
          onMouseEnter={() => setLangHovered(true)}
          onMouseLeave={() => setLangHovered(false)}
          className="h-[56px] w-full cursor-default"
        >
          <AnimatePresence mode="wait" initial={false}>
            {!langHovered ? (
              <motion.div
                key="pc-lang-front"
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
                key="pc-lang-back"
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
        </div>
      </div>

      {/* Official Brand GitHub (Black-White) & LinkedIn (Blue-White) Buttons with matching 3D shadows */}
      <div className="relative z-10 grid grid-cols-2 gap-2.5">
        <a
          href={PROFILE.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-3d-raised inline-flex items-center justify-start gap-2.5 rounded-xl border border-white/25 bg-[#0d1117] px-3.5 py-2.5 text-left font-mono text-xs font-medium text-white hover:border-white/50 hover:bg-[#161b22]"
        >
          <GitHubMark className="h-3.5 w-3.5 shrink-0" />
          <span>GitHub</span>
        </a>

        <a
          href={PROFILE.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-3d-raised inline-flex items-center justify-start gap-2.5 rounded-xl border border-[#0A66C2] bg-[#0A66C2] px-3.5 py-2.5 text-left font-mono text-xs font-medium text-white hover:bg-[#004182]"
        >
          <LinkedInMark className="h-3.5 w-3.5 shrink-0" />
          <span>LinkedIn</span>
        </a>
      </div>

      {/* Full-Width View Resume Button (Dark Mode: White | Light Mode: Black, High-Raised 3D) */}
      <Link
        href="/resume"
        className="btn-3d-raised relative z-20 flex w-full items-center justify-start gap-2.5 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--accent-solid-bg)] px-4 py-2.5 text-left font-mono text-xs font-semibold text-[var(--accent-solid-fg)]"
      >
        <FileText className="h-3.5 w-3.5 shrink-0" />
        <span>View Resume</span>
      </Link>
    </motion.aside>
  );
}
