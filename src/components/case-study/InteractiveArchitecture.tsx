"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type AnimationPlaybackControls,
} from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronsUpDown,
  Cpu,
  Database,
  Radio,
  Terminal,
} from "lucide-react";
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

const MOBILE_STORY_MS = 4800;

interface StackPose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  zIndex: number;
}

interface DeckTransition {
  seq: number;
  type: "send-to-back" | "pull-to-front";
  movingId: string;
  counterId: string;
  arcY: number;
}

const clampNum = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));

const getStackPose = (offset: number): StackPose => {
  if (offset === 0) {
    return { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30 };
  }
  if (offset === 1) {
    return { x: 7, y: 8, rotate: 2.6, scale: 0.955, zIndex: 20 };
  }
  if (offset === 2) {
    return { x: -6, y: 14, rotate: -2.4, scale: 0.91, zIndex: 10 };
  }
  return { x: 3, y: 19, rotate: 1.4, scale: 0.87, zIndex: 5 };
};

interface MobileDeckCardProps {
  node: ArchitectureNode;
  cardIdx: number;
  offset: number;
  isFront: boolean;
  isHolding: boolean;
  prefersReduced: boolean;
  transitionEvent: DeckTransition | null;
  onHoldStart: (e: React.PointerEvent<HTMLDivElement>) => void;
  onHoldEnd: (e: React.PointerEvent<HTMLDivElement>) => void;
  onHoldCancel: () => void;
  onDragStart: () => void;
  onDragMove: (dist: number) => void;
  onDragRelease: (ox: number, oy: number, vx: number) => void;
}

function MobileDeckCard({
  node,
  cardIdx,
  offset,
  isFront,
  isHolding,
  prefersReduced,
  transitionEvent,
  onHoldStart,
  onHoldEnd,
  onHoldCancel,
  onDragStart,
  onDragMove,
  onDragRelease,
}: MobileDeckCardProps) {
  const pose = getStackPose(offset);
  const meta = LAYER_META[node.layer];
  const Icon = meta.icon;

  // Pure GPU-only MotionValues — zero React re-renders, zero useTransform overhead, zero CSS filter repaints
  const cardRef = useRef<HTMLDivElement | null>(null);
  const mvX = useMotionValue(pose.x);
  const mvY = useMotionValue(pose.y);
  const mvRotate = useMotionValue(pose.rotate);
  const mvScale = useMotionValue(pose.scale);

  const controlsRef = useRef<AnimationPlaybackControls[]>([]);
  const lastSeqRef = useRef(0);
  const animRunIdRef = useRef(0);

  const stopRunning = () => {
    controlsRef.current.forEach((c) => c.stop());
    controlsRef.current = [];
  };

  const setZ = (z: number) => {
    if (cardRef.current) {
      cardRef.current.style.zIndex = String(z);
    }
  };

  // Sync card position & run ultra-fast GPU elliptical wrist-arc loops
  useEffect(() => {
    const runId = ++animRunIdRef.current;
    stopRunning();

    const isFreshEvent =
      transitionEvent !== null && transitionEvent.seq !== lastSeqRef.current;

    if (isFreshEvent && transitionEvent) {
      lastSeqRef.current = transitionEvent.seq;
    }

    const activeEvent = isFreshEvent ? transitionEvent : null;
    const isMoving = activeEvent?.movingId === node.id;
    const isCounter = activeEvent?.counterId === node.id;

    if (prefersReduced) {
      mvX.set(pose.x);
      mvY.set(pose.y);
      mvRotate.set(pose.rotate);
      mvScale.set(pose.scale);
      setZ(pose.zIndex);
      return;
    }

    const outEase: [number, number, number, number] = [0.22, 0.9, 0.32, 1];
    const inEase: [number, number, number, number] = [0.2, 0.95, 0.3, 1];
    const outDur = 0.18;
    const inDur = 0.25;

    // 1. TOP -> BOTTOM: Fast left-wrist arc (lifts slightly up on peel-out, dips underneath to bottom slot)
    if (isMoving && activeEvent?.type === "send-to-back") {
      setZ(45);
      const startArcY = clampNum(activeEvent.arcY, -22, 22);

      const outControls = [
        animate(mvX, -228, { duration: outDur, ease: outEase }),
        animate(mvY, startArcY - 12, { duration: outDur, ease: outEase }),
        animate(mvRotate, -13, { duration: outDur, ease: outEase }),
        animate(mvScale, 0.9, { duration: outDur, ease: outEase }),
      ];
      controlsRef.current = outControls;

      Promise.all(outControls.map((c) => c.finished)).then(() => {
        if (animRunIdRef.current !== runId) return;
        setZ(2);
        controlsRef.current = [
          animate(mvX, pose.x, { duration: inDur, ease: inEase }),
          animate(mvY, pose.y, { duration: inDur, ease: inEase }),
          animate(mvRotate, pose.rotate, { duration: inDur, ease: inEase }),
          animate(mvScale, pose.scale, { duration: inDur, ease: inEase }),
        ];
      });
      return;
    }

    // 2. BOTTOM -> TOP: Fast pull-from-back arc (slides out right from underneath, lifts over top, lands softly)
    if (isMoving && activeEvent?.type === "pull-to-front") {
      setZ(2);
      const startArcY = clampNum(activeEvent.arcY, -22, 22);

      const outControls = [
        animate(mvX, 228, { duration: outDur, ease: outEase }),
        animate(mvY, startArcY + 14, { duration: outDur, ease: outEase }),
        animate(mvRotate, 12, { duration: outDur, ease: outEase }),
        animate(mvScale, 0.92, { duration: outDur, ease: outEase }),
      ];
      controlsRef.current = outControls;

      Promise.all(outControls.map((c) => c.finished)).then(() => {
        if (animRunIdRef.current !== runId) return;
        setZ(45);
        controlsRef.current = [
          animate(mvX, 0, { duration: inDur, ease: inEase }),
          animate(mvY, 0, { duration: inDur, ease: inEase }),
          animate(mvRotate, 0, { duration: inDur, ease: inEase }),
          animate(mvScale, 1, { duration: inDur, ease: inEase }),
        ];
      });
      return;
    }

    // 3. ADJACENT CARD COUNTER-SWAY: Quick gentle room-making sway
    if (isCounter && activeEvent) {
      setZ(pose.zIndex);
      const swayX = activeEvent.type === "send-to-back" ? 18 : -18;
      const swayRot = activeEvent.type === "send-to-back" ? 2 : -2;
      controlsRef.current = [
        animate(mvX, [mvX.get(), swayX, pose.x], {
          duration: outDur + inDur,
          times: [0, 0.42, 1],
          ease: inEase,
        }),
        animate(mvY, pose.y, { duration: inDur, ease: inEase }),
        animate(mvRotate, [mvRotate.get(), swayRot, pose.rotate], {
          duration: outDur + inDur,
          times: [0, 0.42, 1],
          ease: inEase,
        }),
        animate(mvScale, pose.scale, { duration: inDur, ease: inEase }),
      ];
      return;
    }

    // 4. STANDARD STACK RE-SEAT: Fast GPU settle for remaining cards
    setZ(pose.zIndex);
    controlsRef.current = [
      animate(mvX, pose.x, { duration: inDur, ease: inEase }),
      animate(mvY, pose.y, { duration: inDur, ease: inEase }),
      animate(mvRotate, pose.rotate, { duration: inDur, ease: inEase }),
      animate(mvScale, pose.scale, { duration: inDur, ease: inEase }),
    ];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offset, transitionEvent?.seq, prefersReduced]);

  useEffect(() => {
    return () => stopRunning();
  }, []);

  return (
    <motion.div
      ref={cardRef}
      drag={isFront}
      dragConstraints={{ left: -88, right: 88, top: -24, bottom: 24 }}
      dragElastic={0.14}
      onDragStart={() => {
        stopRunning();
        onDragStart();
      }}
      onDrag={(_, info) => {
        mvRotate.set(clampNum(info.offset.x * 0.085, -13, 13));
        onDragMove(Math.hypot(info.offset.x, info.offset.y));
      }}
      onDragEnd={(_, info) => {
        const { x: ox, y: oy } = info.offset;
        const { x: vx } = info.velocity;
        const dist = Math.hypot(ox, oy);

        // Pure vertical scroll swipe -> gently scroll page & cushion card back
        const isPureVertical = Math.abs(oy) > 22 && Math.abs(ox) < 13;
        const triggeredLeft = !isPureVertical && (ox < -26 || vx < -150 || (dist > 32 && ox < -14));
        const triggeredRight = !isPureVertical && (ox > 26 || vx > 150 || (dist > 32 && ox > 14));

        if (!triggeredLeft && !triggeredRight) {
          stopRunning();
          const snapEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
          controlsRef.current = [
            animate(mvX, 0, { duration: 0.22, ease: snapEase }),
            animate(mvY, 0, { duration: 0.22, ease: snapEase }),
            animate(mvRotate, 0, { duration: 0.22, ease: snapEase }),
            animate(mvScale, 1, { duration: 0.22, ease: snapEase }),
          ];
        }

        onDragRelease(ox, oy, vx);
      }}
      onPointerDown={isFront ? onHoldStart : undefined}
      onPointerUp={isFront ? onHoldEnd : undefined}
      onPointerCancel={isFront ? onHoldCancel : undefined}
      whileDrag={{ scale: 1.015, cursor: "grabbing" }}
      style={{
        x: mvX,
        y: mvY,
        rotate: mvRotate,
        scale: mvScale,
        zIndex: pose.zIndex,
        transformOrigin: "50% 85%",
        backgroundColor: "var(--lab-tile-open-bg)",
        borderColor:
          isFront && isHolding
            ? "var(--torch-blue)"
            : isFront
              ? "var(--border-glass-strong)"
              : "var(--border-glass)",
        boxShadow: isFront
          ? "0 16px 32px -12px rgba(0, 0, 0, 0.52)"
          : "0 8px 18px -12px rgba(0, 0, 0, 0.38)",
      }}
      className={cn(
        "absolute inset-x-2.5 top-0 flex h-[282px] flex-col justify-between overflow-hidden rounded-2xl border p-4 will-change-transform",
        isFront ? "cursor-grab touch-none" : "pointer-events-none"
      )}
    >
      {/* Subtle tactile ambient crown sheen on active front card */}
      {isFront && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-sky-400/[0.07] via-sky-400/[0.02] to-transparent"
        />
      )}

      <div className="relative z-10">
        {/* Layer Badge + Stage Number */}
        <div className="flex items-center justify-between gap-2">
          <span
            style={{
              backgroundColor: isFront ? "var(--torch-blue)" : "var(--lab-tile-bg)",
              color: isFront ? "var(--preview-btn-fg)" : "var(--fg-secondary)",
            }}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-bold"
          >
            <Icon className="h-3 w-3" />
            {meta.badge}
          </span>

          <span className="font-mono text-[10px] font-semibold text-[var(--fg-secondary)]">
            STAGE 0{cardIdx + 1}
          </span>
        </div>

        {/* Stage Title */}
        <h4 className="mt-2.5 font-display text-lg leading-snug font-extrabold text-[var(--fg-primary)]">
          {node.label}
        </h4>

        {/* Tech Stack Strip */}
        <p className="mt-1 font-mono text-[10.5px] text-[var(--torch-blue)]">
          {node.tech}
        </p>

        {/* Main Readable Explanation */}
        <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--fg-primary)]/90">
          {node.description}
        </p>
      </div>

      {/* Subtle Interactive Hint Bar */}
      <div className="relative z-10 flex items-center justify-between border-t border-[var(--border-glass)] pt-2 font-mono text-[9.5px] text-[var(--fg-secondary)]">
        <span className="inline-flex items-center gap-0.5">
          <ChevronLeft className="h-3 w-3" />
          Prev
        </span>
        <span className="text-[var(--fg-muted)]">
          {isFront && isHolding ? "Release to resume" : "Hold to pause"}
        </span>
        <span className="inline-flex items-center gap-0.5">
          Next
          <ChevronRight className="h-3 w-3" />
        </span>
      </div>
    </motion.div>
  );
}

function MobilePaperStoryPipeline({
  nodes,
  title,
}: {
  nodes: ArchitectureNode[];
  title: string;
}) {
  const prefersReduced = !!useReducedMotion();
  const [index, setIndex] = useState(0);
  const [transitionEvent, setTransitionEvent] = useState<DeckTransition | null>(null);
  const [isHolding, setIsHolding] = useState(false);

  const indexRef = useRef(0);
  const seqRef = useRef(0);
  const elapsedRef = useRef(0);
  const lastTickRef = useRef<number | null>(null);
  const pointerDownRef = useRef<{ x: number; y: number; time: number } | null>(null);
  const draggedRef = useRef(false);
  const deckRef = useRef<HTMLDivElement | null>(null);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const syncProgressBars = useCallback((activeIdx: number, ratio: number) => {
    barRefs.current.forEach((bar, idx) => {
      if (!bar) return;
      const scale = idx < activeIdx ? 1 : idx === activeIdx ? ratio : 0;
      bar.style.transform = `scaleX(${scale})`;
    });
  }, []);

  const goNext = useCallback(
    (arcY = -8) => {
      if (nodes.length <= 1) return;
      const currIdx = indexRef.current;
      const nextIdx = (currIdx + 1) % nodes.length;
      const leavingId = nodes[currIdx]?.id;
      const incomingId = nodes[nextIdx]?.id;

      indexRef.current = nextIdx;
      elapsedRef.current = 0;
      syncProgressBars(nextIdx, 0);
      setIndex(nextIdx);

      if (leavingId && incomingId) {
        seqRef.current += 1;
        setTransitionEvent({
          seq: seqRef.current,
          type: "send-to-back",
          movingId: leavingId,
          counterId: incomingId,
          arcY,
        });
      }
    },
    [nodes, syncProgressBars]
  );

  const goPrev = useCallback(
    (arcY = 8) => {
      if (nodes.length <= 1) return;
      const currIdx = indexRef.current;
      const prevIdx = (currIdx - 1 + nodes.length) % nodes.length;
      const returningId = nodes[prevIdx]?.id;
      const displacedId = nodes[currIdx]?.id;

      indexRef.current = prevIdx;
      elapsedRef.current = 0;
      syncProgressBars(prevIdx, 0);
      setIndex(prevIdx);

      if (returningId && displacedId) {
        seqRef.current += 1;
        setTransitionEvent({
          seq: seqRef.current,
          type: "pull-to-front",
          movingId: returningId,
          counterId: displacedId,
          arcY,
        });
      }
    },
    [nodes, syncProgressBars]
  );

  // Zero-re-render 60/120fps requestAnimationFrame story timer (updates DOM scaleX directly — 0 React renders/sec!)
  // Only active on mobile (< 1024px) so desktop never runs hidden mobile loops
  useEffect(() => {
    if (prefersReduced || nodes.length <= 1) return;
    const mq = window.matchMedia("(max-width: 1023px)");
    let rafId = 0;

    const tick = (now: number) => {
      if (lastTickRef.current !== null && !isHolding && !document.hidden) {
        elapsedRef.current += now - lastTickRef.current;
        if (elapsedRef.current >= MOBILE_STORY_MS) {
          goNext(-8);
        } else {
          const activeBar = barRefs.current[indexRef.current];
          if (activeBar) {
            activeBar.style.transform = `scaleX(${elapsedRef.current / MOBILE_STORY_MS})`;
          }
        }
      }
      lastTickRef.current = now;
      rafId = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (rafId) return;
      lastTickRef.current = performance.now();
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      if (!rafId) return;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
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
  }, [isHolding, prefersReduced, nodes.length, goNext]);

  const jumpTo = (targetIdx: number) => {
    if (targetIdx === indexRef.current) return;
    const currIdx = indexRef.current;
    const goingForward = targetIdx > currIdx;
    const currId = nodes[currIdx]?.id;
    const targetId = nodes[targetIdx]?.id;

    indexRef.current = targetIdx;
    elapsedRef.current = 0;
    syncProgressBars(targetIdx, 0);
    setIndex(targetIdx);

    if (currId && targetId) {
      seqRef.current += 1;
      setTransitionEvent({
        seq: seqRef.current,
        type: goingForward ? "send-to-back" : "pull-to-front",
        movingId: goingForward ? currId : targetId,
        counterId: goingForward ? targetId : currId,
        arcY: goingForward ? -8 : 8,
      });
    }
  };

  const handleHoldStart = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsHolding(true);
    draggedRef.current = false;
    pointerDownRef.current = { x: e.clientX, y: e.clientY, time: performance.now() };
  };

  const handleHoldEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    const down = pointerDownRef.current;
    pointerDownRef.current = null;
    setIsHolding(false);

    if (!down || draggedRef.current) return;
    const dx = Math.abs(e.clientX - down.x);
    const dy = Math.abs(e.clientY - down.y);
    const heldMs = performance.now() - down.time;

    // Quick tap (< 220ms & minimal movement) flips prev/next; longer hold just resumes timer
    if (heldMs < 220 && dx < 12 && dy < 12 && deckRef.current) {
      const rect = deckRef.current.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
      if (relX < 0.5) {
        goPrev(8);
      } else {
        goNext(-8);
      }
    }
  };

  const handleHoldCancel = () => {
    pointerDownRef.current = null;
    setIsHolding(false);
  };

  const handleDragRelease = (ox: number, oy: number, vx: number) => {
    setIsHolding(false);
    const dist = Math.hypot(ox, oy);

    // Almost purely vertical swipe -> let user scroll page smoothly
    if (Math.abs(oy) > 22 && Math.abs(ox) < 13) {
      window.scrollBy({ top: -oy * 1.6, behavior: "smooth" });
      return;
    }

    // Left swipe (any angle: straight left, up-left, down-left) -> Next card (top loops to bottom)
    if (ox < -26 || vx < -150 || (dist > 32 && ox < -14)) {
      goNext(oy * 0.7);
    }
    // Right swipe (any angle: straight right, up-right, down-right) -> Prev card (bottom arcs to front)
    else if (ox > 26 || vx > 150 || (dist > 32 && ox > 14)) {
      goPrev(oy * 0.7);
    }
  };

  return (
    <div className="lg:hidden">
      {/* Header Row */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[var(--fg-primary)]/85">
            {"// System Flow · Card Deck"}
          </p>
          <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--fg-primary)]">
            {title}
          </h3>
        </div>

        <span
          style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-glass-strong)] px-2.5 py-1 font-mono text-[10px] font-semibold text-[var(--fg-primary)]"
        >
          <span
            style={
              !isHolding
                ? { backgroundColor: "var(--torch-blue)", boxShadow: "var(--torch-glow)" }
                : undefined
            }
            className={cn("h-1.5 w-1.5 shrink-0 rounded-full", isHolding && "bg-amber-400")}
          />
          {isHolding ? "Paused" : `0${index + 1} / 0${nodes.length}`}
        </span>
      </div>

      {/* GPU-Smooth Instagram-Story Segmented Progress Bars (Direct DOM scaleX, zero React re-renders) */}
      <div
        className="mb-3.5 grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${nodes.length}, minmax(0, 1fr))` }}
      >
        {nodes.map((n, idx) => {
          const currentScale =
            idx < index ? 1 : idx === index ? elapsedRef.current / MOBILE_STORY_MS : 0;
          return (
            <button
              key={n.id}
              type="button"
              aria-label={`Jump to stage ${idx + 1}: ${n.label}`}
              onClick={() => jumpTo(idx)}
              className="h-2.5 cursor-pointer py-1 focus:outline-none"
            >
              <span className="block h-[3px] w-full overflow-hidden rounded-full bg-[var(--border-glass-strong)]/40">
                <span
                  ref={(el) => {
                    barRefs.current[idx] = el;
                  }}
                  style={{
                    transform: `scaleX(${currentScale})`,
                    transformOrigin: "left center",
                    backgroundColor: "var(--torch-blue)",
                    boxShadow: idx === index ? "var(--torch-glow)" : undefined,
                  }}
                  className="block h-full w-full rounded-full will-change-transform"
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Physical Fan-Stacked Swipeable Card Deck (Natural Wrist-Tilt | Elliptical Orbit | Hold to Pause) */}
      <div
        ref={deckRef}
        onContextMenu={(e) => e.preventDefault()}
        style={{ WebkitTouchCallout: "none" }}
        className="relative mx-auto h-[310px] w-full select-none px-1.5 pb-5"
      >
        {nodes.map((node, cardIdx) => {
          const offset = (cardIdx - index + nodes.length) % nodes.length;
          return (
            <MobileDeckCard
              key={node.id}
              node={node}
              cardIdx={cardIdx}
              offset={offset}
              isFront={offset === 0}
              isHolding={isHolding}
              prefersReduced={prefersReduced}
              transitionEvent={transitionEvent}
              onHoldStart={handleHoldStart}
              onHoldEnd={handleHoldEnd}
              onHoldCancel={handleHoldCancel}
              onDragStart={() => setIsHolding(true)}
              onDragMove={(dist) => {
                if (dist > 8) draggedRef.current = true;
              }}
              onDragRelease={handleDragRelease}
            />
          );
        })}
      </div>
    </div>
  );
}

export function InteractiveArchitecture({
  nodes,
  title = "Live System Pipeline",
  embedded = false,
}: InteractiveArchitectureProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandAll, setExpandAll] = useState(false);

  const activeNode = nodes[activeIndex] ?? nodes[0];

  // Desktop-only keyboard shortcuts (← / ↑ previous stage, → / ↓ next stage)
  useEffect(() => {
    if (nodes.length <= 1) return;
    const mq = window.matchMedia("(min-width: 1024px)");

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!mq.matches) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setExpandAll(false);
        setActiveIndex((prev) => (prev + 1) % nodes.length);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setExpandAll(false);
        setActiveIndex((prev) => (prev - 1 + nodes.length) % nodes.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nodes.length]);

  if (!activeNode) return null;

  const content = (
    <>
      {/* MOBILE (< lg): Instagram-Story Style Sliding Paper-Deck Reader (untouched) */}
      <MobilePaperStoryPipeline nodes={nodes} title={title} />

      {/* DESKTOP (lg+): Reimagined Connected Vertical Signal-Flow Timeline (Hover/Click + Expand All) */}
      <div className="hidden h-full flex-col justify-between gap-4 lg:flex">
        {/* Clean Header + 1-Click Expand All / Focus Toggle */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-glass)] pb-3.5">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-muted)]">
              {"// System Flow · Click any stage to inspect"}
            </p>
            <h3 className="mt-0.5 font-display text-lg font-bold text-[var(--fg-primary)]">
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setExpandAll((prev) => !prev)}
            aria-pressed={expandAll}
            style={{ backgroundColor: "var(--lab-tile-open-bg)" }}
            className={cn(
              "btn-3d-raised inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors",
              expandAll
                ? "border-[var(--torch-blue)] text-[var(--torch-blue)]"
                : "border-[var(--border-glass-strong)] text-[var(--fg-primary)] hover:border-[var(--fg-primary)]"
            )}
          >
            <ChevronsUpDown className="h-3.5 w-3.5" />
            <span>{expandAll ? "Focus One" : "Expand All"}</span>
          </button>
        </div>

        {/* Linear Vertical Pipeline (01 -> 02 -> 03 -> 04) with Connected Glowing Signal Conduit */}
        <div className="relative flex flex-1 flex-col justify-center gap-2.5">
          {nodes.map((node, index) => {
            const meta = LAYER_META[node.layer];
            const Icon = meta.icon;
            const isSelected = expandAll || index === activeIndex;
            const isCurrent = index === activeIndex;
            const isPassed = expandAll || index <= activeIndex;
            const isLast = index === nodes.length - 1;
            const wireLit = expandAll || index < activeIndex;

            return (
              <div
                key={node.id}
                className="relative flex items-stretch gap-3"
              >
                {/* Left Signal Conduit Column (Step Node + Vertical Connecting Wire) */}
                <div className="relative flex w-8 shrink-0 flex-col items-center">
                  {/* Top connector stub (invisible spacer on stage 01 so every circle aligns with its stage header) */}
                  <span
                    aria-hidden="true"
                    style={
                      index > 0 && isPassed
                        ? { backgroundColor: "var(--torch-blue)" }
                        : undefined
                    }
                    className={cn(
                      "h-3 w-[2px] transition-colors duration-300",
                      index === 0
                        ? "bg-transparent"
                        : !isPassed && "bg-[var(--border-glass-strong)]/60"
                    )}
                  />

                  {/* Step Number Node */}
                  <button
                    type="button"
                    onClick={() => {
                      setExpandAll(false);
                      setActiveIndex(index);
                    }}
                    aria-label={`Inspect stage 0${index + 1}: ${node.label}`}
                    style={
                      isCurrent || expandAll
                        ? {
                            borderColor: "var(--torch-blue)",
                            backgroundColor: "var(--torch-blue)",
                            color: "var(--preview-btn-fg)",
                            boxShadow: "var(--torch-glow)",
                          }
                        : isPassed
                          ? {
                              borderColor: "var(--torch-blue)",
                              backgroundColor: "var(--lab-tile-open-bg)",
                              color: "var(--torch-blue)",
                            }
                          : {
                              backgroundColor: "var(--lab-tile-open-bg)",
                            }
                    }
                    className={cn(
                      "relative z-10 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border font-mono text-[11px] font-bold transition-all duration-300",
                      !isPassed && "border-[var(--border-glass-strong)] text-[var(--fg-muted)]"
                    )}
                  >
                    0{index + 1}
                  </button>

                  {/* Bottom connector wire extending cleanly pixel-to-pixel into the next stage's top stub */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      style={
                        wireLit
                          ? { backgroundColor: "var(--torch-blue)" }
                          : undefined
                      }
                      className={cn(
                        "-mb-2.5 w-[2px] flex-1 transition-colors duration-300",
                        !wireLit && "bg-[var(--border-glass-strong)]/60"
                      )}
                    />
                  )}
                </div>

                {/* Right Interactive Stage Card */}
                <button
                  type="button"
                  onClick={() => {
                    if (expandAll) {
                      setExpandAll(false);
                      setActiveIndex(index);
                    } else {
                      setActiveIndex(index);
                    }
                  }}
                  aria-expanded={isSelected}
                  style={{
                    backgroundColor: isSelected
                      ? "var(--surface-inset-strong)"
                      : "var(--surface-inset)",
                    borderColor: isCurrent && !expandAll ? "var(--torch-blue)" : undefined,
                  }}
                  className={cn(
                    "group relative flex-1 cursor-pointer overflow-hidden rounded-xl border px-4 py-3 text-left backdrop-blur-md transition-all duration-200 focus:outline-none",
                    !(isCurrent && !expandAll) &&
                      "border-[var(--border-glass)] hover:border-[var(--border-glass-strong)]"
                  )}
                >
                  {/* Stage Header Row: Layer Badge + Title + Tech Chip */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={
                          isCurrent || expandAll
                            ? {
                                backgroundColor: "var(--torch-blue)",
                                color: "var(--preview-btn-fg)",
                              }
                            : {
                                backgroundColor: "var(--lab-tile-bg)",
                                color: "var(--fg-secondary)",
                              }
                        }
                        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-[var(--border-glass)] px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-wide transition-colors duration-200"
                      >
                        <Icon className="h-3 w-3" />
                        {meta.badge}
                      </span>
                      <span className="truncate font-display text-[15px] font-bold text-[var(--fg-primary)]">
                        {node.label}
                      </span>
                    </div>

                    <span
                      style={{ backgroundColor: "var(--lab-tile-bg)" }}
                      className="shrink-0 rounded-lg border border-[var(--border-glass)] px-2 py-0.5 font-mono text-[10.5px] text-[var(--fg-secondary)]"
                    >
                      {node.tech}
                    </span>
                  </div>

                  {/* Inline Description Reveal (Zero Eye-Bouncing!) */}
                  <AnimatePresence initial={false}>
                    {isSelected && (
                      <motion.div
                        key="desc"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-2.5 border-l-2 border-[var(--torch-blue)] pl-3 text-[13px] leading-relaxed text-[var(--fg-secondary)]">
                          {node.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </div>
            );
          })}
        </div>

        {/* Compact End-to-End Flow Trace + Prev/Next Stepper */}
        <div className="flex items-center justify-between gap-3 border-t border-[var(--border-glass)] pt-3">
          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
            {nodes.map((n, idx) => {
              const current = !expandAll && idx === activeIndex;
              return (
                <React.Fragment key={n.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setExpandAll(false);
                      setActiveIndex(idx);
                    }}
                    className={cn(
                      "cursor-pointer rounded-md px-1.5 py-0.5 transition-colors",
                      current
                        ? "bg-[var(--surface-inset-strong)] font-semibold text-[var(--torch-blue)]"
                        : "text-[var(--fg-muted)] hover:text-[var(--fg-primary)]"
                    )}
                  >
                    0{idx + 1} {LAYER_META[n.layer].badge}
                  </button>
                  {idx < nodes.length - 1 && (
                    <ArrowRight className="h-3 w-3 shrink-0 text-[var(--fg-subtle)]" />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setExpandAll(false);
                setActiveIndex((prev) => (prev - 1 + nodes.length) % nodes.length);
              }}
              aria-label="Previous pipeline stage"
              title="Previous stage (← / ↑)"
              className="btn-3d-raised flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-glass-strong)] bg-[var(--lab-tile-open-bg)] text-[var(--fg-primary)]"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setExpandAll(false);
                setActiveIndex((prev) => (prev + 1) % nodes.length);
              }}
              aria-label="Next pipeline stage"
              title="Next stage (→ / ↓)"
              className="btn-3d-raised flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-glass-strong)] bg-[var(--lab-tile-open-bg)] text-[var(--fg-primary)]"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </>
  );

  if (embedded) {
    return (
      <section className="h-full rounded-xl border border-[var(--border-glass)] bg-[var(--lab-tile-bg)] p-4 sm:p-5 lg:rounded-2xl lg:bg-[var(--surface-inset)] lg:backdrop-blur-md">
        {content}
      </section>
    );
  }

  return <LiquidGlassCard className="p-5 sm:p-6">{content}</LiquidGlassCard>;
}
