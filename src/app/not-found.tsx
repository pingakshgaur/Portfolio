import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[82vh] max-w-2xl items-center justify-center px-4 py-12">
      <LiquidGlassCard variant="bright" className="w-full p-8 text-center sm:p-10">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--torch-blue)]">
          404 // SIGNAL LOST
        </p>
        <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-[var(--fg-primary)] sm:text-5xl">
          Page Not Found.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[var(--fg-secondary)]">
          The route you&apos;re looking for doesn&apos;t exist or has moved. Jump back to the
          portfolio overview, inspect the resume, or{" "}
          <span className="hidden lg:inline">
            press{" "}
            <kbd className="rounded border border-[var(--border-glass-strong)] bg-[var(--surface-inset)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--fg-primary)]">
              ⌘K
            </kbd>
          </span>
          <span className="lg:hidden">tap the search icon above</span> to navigate anywhere.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-3d-raised inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass-strong)] bg-[var(--accent-solid-bg)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent-solid-fg)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </Link>
          <Link
            href="/resume"
            style={{ backgroundColor: "var(--lab-tile-bg)" }}
            className="btn-3d-raised inline-flex items-center gap-2 rounded-xl border border-[var(--border-glass-strong)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--fg-primary)]"
          >
            <FileText className="h-3.5 w-3.5" />
            View Resume
          </Link>
        </div>
      </LiquidGlassCard>
    </div>
  );
}
