"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Command, FileText, Home, Layers } from "lucide-react";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

export function MobileQuickBar() {
  const pathname = usePathname();
  const { setCommandOpen } = useStudioUI();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-4 lg:hidden"
    >
      <div
        style={{ boxShadow: "var(--shadow-elevated)" }}
        className="pointer-events-auto inline-flex items-center gap-1 rounded-2xl border border-[var(--border-glass-strong)] bg-[var(--surface-elevated)] p-1.5 backdrop-blur-xl"
      >
        <Link
          href="/"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] transition",
            pathname === "/"
              ? "bg-[var(--accent-solid-bg)] font-semibold text-[var(--accent-solid-fg)]"
              : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
          )}
        >
          <Home className="h-3.5 w-3.5" />
          <span>Home</span>
        </Link>

        <Link
          href="/#projects"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] transition",
            pathname.startsWith("/work")
              ? "bg-[var(--accent-solid-bg)] font-semibold text-[var(--accent-solid-fg)]"
              : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
          )}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>Work</span>
        </Link>

        <Link
          href="/resume"
          className={cn(
            "inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-[11px] transition",
            pathname === "/resume"
              ? "bg-[var(--accent-solid-bg)] font-semibold text-[var(--accent-solid-fg)]"
              : "text-[var(--fg-secondary)] hover:text-[var(--fg-primary)]"
          )}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>Resume</span>
        </Link>

        <button
          type="button"
          onClick={() => setCommandOpen(true)}
          aria-label="Open Command Palette"
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-glass)] bg-[var(--surface-inset)] px-2.5 py-2 font-mono text-[11px] text-[var(--fg-primary)] transition hover:border-[var(--border-glass-strong)]"
        >
          <Command className="h-3.5 w-3.5" />
          <span>K</span>
        </button>
      </div>
    </nav>
  );
}
