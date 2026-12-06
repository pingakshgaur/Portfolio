"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Command, Moon, Sparkles, Sun } from "lucide-react";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

export function SubpageControls() {
  const { theme, toggleTheme, particlesEnabled, toggleParticles, setCommandOpen } = useStudioUI();

  return (
    <div
      style={{ boxShadow: "var(--shadow-elevated)" }}
      className="hidden items-center divide-x divide-[var(--border-glass-strong)] overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] backdrop-blur-md lg:inline-flex"
    >
      <button
        type="button"
        onClick={() => setCommandOpen(true)}
        title="Open Command Palette (Ctrl/⌘ + K)"
        aria-label="Open Command Palette"
        className="inline-flex h-9 cursor-pointer items-center gap-1 px-2.5 font-mono text-[11px] text-[var(--fg-muted)] transition hover:bg-[var(--surface-inset-strong)] hover:text-[var(--fg-primary)]"
      >
        <Command className="h-3 w-3" />
        <span>K</span>
      </button>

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
        className="relative flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)]"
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

      <button
        type="button"
        onClick={(e) => toggleTheme(e)}
        title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
        aria-label="Toggle Dark and Light theme"
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)]"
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
  );
}
