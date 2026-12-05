"use client";

import React from "react";
import { Command, Moon, Sparkles, Sun } from "lucide-react";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

export function SubpageControls() {
  const { theme, toggleTheme, particlesEnabled, toggleParticles, setCommandOpen } = useStudioUI();

  return (
    <div
      style={{ boxShadow: "var(--shadow-elevated)" }}
      className="hidden items-center overflow-hidden rounded-xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] backdrop-blur-md lg:inline-flex"
    >
      <button
        type="button"
        onClick={toggleTheme}
        title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
        aria-label="Toggle Dark and Light theme"
        className="flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)]"
      >
        {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
      </button>

      <div className="h-5 w-px bg-[var(--border-glass)]" />

      <button
        type="button"
        onClick={toggleParticles}
        title={particlesEnabled ? "Particles ON — Click to turn OFF" : "Particles OFF — Click to turn ON"}
        aria-label={particlesEnabled ? "Turn particles off" : "Turn particles on"}
        aria-pressed={particlesEnabled}
        className="relative flex h-9 w-9 cursor-pointer items-center justify-center text-[var(--fg-primary)] transition hover:bg-[var(--surface-inset-strong)]"
      >
        <Sparkles className={cn("h-3.5 w-3.5 transition-opacity", !particlesEnabled && "opacity-40")} />
        {!particlesEnabled && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute h-[1.5px] w-4 -rotate-45 rounded-full bg-current"
          />
        )}
      </button>

      <div className="h-5 w-px bg-[var(--border-glass)]" />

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
    </div>
  );
}
