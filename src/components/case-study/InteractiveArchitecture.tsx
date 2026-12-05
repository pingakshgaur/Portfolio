"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Pause, Play, Radio, Terminal } from "lucide-react";
import type { ArchitectureNode } from "@/data/profile";
import { LiquidGlassCard } from "@/components/ui/LiquidGlassCard";
import { cn } from "@/lib/utils";

interface InteractiveArchitectureProps {
  nodes: ArchitectureNode[];
  title?: string;
  embedded?: boolean;
}

const LAYER_META = {
  input: { icon: Radio, badge: "INPUT" },
  core: { icon: Terminal, badge: "CORE" },
  ai: { icon: Cpu, badge: "INTELLIGENCE" },
  output: { icon: Database, badge: "OUTPUT" },
};

const DWELL_MS = 3200;

export function InteractiveArchitecture({
  nodes,
  title = "Live System Pipeline",
  embedded = false,
}: InteractiveArchitectureProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [isHovered, setIsHovered] = useState(false);

  const activeNode = nodes[activeIndex] ?? nodes[0];

  // Auto-advance the live signal along the pipeline unless paused or hovered
  useEffect(() => {
    if (!isPlaying || isHovered || prefersReduced || nodes.length <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % nodes.length);
    }, DWELL_MS);
    return () => clearInterval(timer);
  }, [isPlaying, isHovered, prefersReduced, nodes.length]);

  if (!activeNode) return null;

  const progressPercent =
    nodes.length > 1 ? (activeIndex / (nodes.length - 1)) * 100 : 100;

  const content = (
    <div
      className="flex h-full flex-col justify-between"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div>
        {/* Pipeline Header + Live Flow Play/Pause Control */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-muted)]">
              {"// Live Signal Flow · Hover or click any stage"}
            </p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--fg-primary)]">
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-glass-strong)] px-3 py-1 font-mono text-[11px] text-[var(--fg-primary)] transition hover:border-[var(--fg-primary)]"
          >
            <span
              style={
                isPlaying && !isHovered
                  ? {
                      backgroundColor: "var(--torch-blue)",
                      boxShadow: "var(--torch-glow)",
                    }
                  : undefined
              }
              className={cn(
                "h-2 w-2 rounded-full transition-all",
                (!isPlaying || isHovered) && "bg-[var(--fg-subtle)] opacity-50"
              )}
            />
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3" />
                <span>{isHovered ? "Inspecting" : "Live Flow"}</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3" />
                <span>Paused</span>
              </>
            )}
          </button>
        </div>

        {/* Interactive Draggable Signal Conduit Slider (01 -> 02 -> 03 -> 04) */}
        <div className="relative mb-4 px-1">
          <div className="group/slider relative flex h-5 items-center">
            {/* Track + Glowing Fill */}
            <div className="relative h-1.5 w-full overflow-hidden rounded-full border border-[var(--border-glass)] bg-[var(--lab-tile-open-bg)]">
              <motion.div
                animate={{ width: `${progressPercent}%` }}
                transition={{ type: "spring", stiffness: 220, damping: 26 }}
                style={{
                  backgroundColor: "var(--torch-blue)",
                  boxShadow: "var(--torch-glow)",
                }}
                className="h-full rounded-full"
              />
              {/* Traveling luminous signal packet */}
              {isPlaying && !isHovered && !prefersReduced && (
                <motion.span
                  key={activeIndex}
                  initial={{ left: `${(activeIndex / nodes.length) * 100}%`, opacity: 0.9 }}
                  animate={{ left: `${((activeIndex + 1) / nodes.length) * 100}%`, opacity: 0 }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  style={{
                    backgroundColor: "var(--torch-blue)",
                    boxShadow: "var(--torch-glow)",
                  }}
                  className="pointer-events-none absolute top-1/2 h-2.5 w-8 -translate-y-1/2 rounded-full blur-[2px]"
                />
              )}
            </div>

            {/* Glowing Interactive Slider Handle Knob */}
            <motion.span
              aria-hidden="true"
              animate={{ left: `calc(${progressPercent}% - 8px)` }}
              transition={{ type: "spring", stiffness: 220, damping: 26 }}
              style={{
                borderColor: "var(--torch-blue)",
                backgroundColor: "var(--lab-tile-bg)",
                boxShadow: "var(--torch-glow)",
              }}
              className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 transition-transform duration-150 group-hover/slider:scale-125"
            />

            {/* Native Range Input Overlay for Butter-Smooth Mouse, Touch & Keyboard Scrubbing */}
            <input
              type="range"
              min={0}
              max={nodes.length - 1}
              step={1}
              value={activeIndex}
              aria-label="Scrub through system pipeline stages"
              onChange={(e) => setActiveIndex(Number(e.target.value))}
              className="absolute inset-0 z-10 h-full w-full cursor-grab opacity-0 active:cursor-grabbing"
            />
          </div>

          {/* Stage step indicators along the rail */}
          <div className="mt-2 grid grid-cols-4 gap-2 font-mono text-[10px]">
            {nodes.map((n, idx) => {
              const reached = idx <= activeIndex;
              const current = idx === activeIndex;
              return (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    "flex items-center gap-1.5 text-left transition-colors",
                    current
                      ? "font-semibold text-[var(--fg-primary)]"
                      : reached
                        ? "text-[var(--fg-secondary)]"
                        : "text-[var(--fg-subtle)]"
                  )}
                >
                  <span
                    style={
                      current
                        ? {
                            backgroundColor: "var(--torch-blue)",
                            boxShadow: "var(--torch-glow)",
                          }
                        : undefined
                    }
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-all",
                      !current && (reached ? "bg-[var(--fg-muted)]" : "bg-[var(--border-glass-strong)]")
                    )}
                  />
                  <span className="truncate">0{idx + 1} · {LAYER_META[n.layer].badge}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Connected Vertical/Staggered Stage Flow Nodes */}
        <div className="relative grid gap-2.5 sm:grid-cols-2">
          {nodes.map((node, index) => {
            const meta = LAYER_META[node.layer];
            const Icon = meta.icon;
            const isSelected = index === activeIndex;
            const isPassed = index < activeIndex;

            return (
              <motion.button
                key={node.id}
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                animate={{
                  y: isSelected ? -2 : 0,
                  scale: isSelected ? 1.01 : 1,
                }}
                transition={{ type: "spring", stiffness: 280, damping: 24 }}
                style={{
                  backgroundColor: "var(--lab-tile-bg)",
                  boxShadow: isSelected
                    ? "var(--lab-tile-open-shadow)"
                    : "var(--lab-tile-shadow)",
                  borderColor: isSelected ? "var(--torch-blue)" : undefined,
                }}
                className={cn(
                  "group relative flex flex-col justify-between overflow-hidden rounded-xl border p-3.5 text-left transition-colors duration-300",
                  !isSelected && "border-[var(--border-glass)] hover:border-[var(--border-glass-strong)]"
                )}
              >
                {/* Top row: layer badge + active torch / step number */}
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{
                      backgroundColor: isSelected
                        ? "var(--torch-blue)"
                        : "var(--lab-tile-open-bg)",
                      color: isSelected ? "var(--preview-btn-fg)" : "var(--fg-muted)",
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors duration-300"
                  >
                    <Icon className="h-3 w-3" />
                    {meta.badge}
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[var(--fg-muted)]">
                    {isSelected && (
                      <span
                        style={{
                          backgroundColor: "var(--torch-blue)",
                          boxShadow: "var(--torch-glow)",
                        }}
                        className="h-1.5 w-1.5 rounded-full"
                      />
                    )}
                    <span className={cn(isPassed && "opacity-55")}>0{index + 1}</span>
                  </span>
                </div>

                <div className="mt-2.5">
                  <p className="text-sm font-semibold text-[var(--fg-primary)]">{node.label}</p>
                  <p className="mt-0.5 truncate font-mono text-[10.5px] text-[var(--fg-muted)]">
                    {node.tech}
                  </p>
                </div>

                {/* Live dwell progress bar along the active node's bottom edge */}
                {isSelected && isPlaying && !isHovered && !prefersReduced && (
                  <motion.span
                    key={`dwell-${activeIndex}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: DWELL_MS / 1000, ease: "linear" }}
                    style={{
                      backgroundColor: "var(--torch-blue)",
                      transformOrigin: "left",
                    }}
                    className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px]"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Animated Live Stage Telemetry Readout */}
      <div
        style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
        className="mt-4 overflow-hidden rounded-xl border border-[var(--border-glass-strong)] p-4"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--fg-primary)]">
                <span
                  style={{
                    backgroundColor: "var(--torch-blue)",
                    boxShadow: "var(--torch-glow)",
                  }}
                  className="h-2 w-2 rounded-full"
                />
                <span>
                  0{activeIndex + 1} · {activeNode.label}
                </span>
              </p>
              <span className="font-mono text-[11px] text-[var(--fg-muted)]">
                {activeNode.tech}
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--fg-secondary)]">
              {activeNode.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <section
        style={{ backgroundColor: "var(--lab-tile-bg)" }}
        className="h-full rounded-xl border border-[var(--border-glass)] p-4 sm:p-5"
      >
        {content}
      </section>
    );
  }

  return <LiquidGlassCard className="p-5 sm:p-6">{content}</LiquidGlassCard>;
}
