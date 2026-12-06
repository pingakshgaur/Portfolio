"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Cpu, Database, Pause, Play, Radio, Terminal } from "lucide-react";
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
const MOBILE_STORY_MS = 4800;

interface StackPose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  zIndex: number;
  brightness: number;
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
    return { x: 0, y: 0, rotate: 0, scale: 1, zIndex: 30, brightness: 1 };
  }
  if (offset === 1) {
    return { x: 7, y: 8, rotate: 2.6, scale: 0.955, zIndex: 20, brightness: 0.94 };
  }
  if (offset === 2) {
    return { x: -6, y: 14, rotate: -2.4, scale: 0.91, zIndex: 10, brightness: 0.88 };
  }
  return { x: 3, y: 19, rotate: 1.4, scale: 0.87, zIndex: 5, brightness: 0.82 };
};

interface MobileDeckCardProps {
  node: ArchitectureNode;
  cardIdx: number;
  offset: number;
  isFront: boolean;
  isHolding: boolean;
  prefersReduced: boolean;
  transitionEvent: DeckTransition | null;
  frontDragX: MotionValue<number>;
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
  frontDragX,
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

  // Individual GPU MotionValues per card — zero React re-renders during motion!
  const mvX = useMotionValue(pose.x);
  const mvY = useMotionValue(pose.y);
  const mvRotate = useMotionValue(pose.rotate);
  const mvScale = useMotionValue(pose.scale);
  const [liveZ, setLiveZ] = useState(pose.zIndex);

  // Live human wrist-tilt while dragging + live breathing lift on card directly underneath
  const wristTilt = useTransform(mvX, [-160, 0, 160], [-13, 0, 13]);
  const underneathLiftY = useTransform(frontDragX, [-110, 0, 110], [-5, 0, -5]);
  const underneathLiftScale = useTransform(frontDragX, [-110, 0, 110], [0.035, 0, 0.035]);
  const underneathStraighten = useTransform(frontDragX, [-110, 0, 110], [-1.8, 0, -1.8]);

  const [isDragging, setIsDragging] = useState(false);
  const lastSeqRef = useRef(0);
  const animRunIdRef = useRef(0);

  // Sync card position & run smooth human elliptical wrist-arc loops
  useEffect(() => {
    const runId = ++animRunIdRef.current;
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
      setLiveZ(pose.zIndex);
      return;
    }

    // 1. TOP -> BOTTOM: Human left-wrist arc (lifts slightly up on peel-out, dips underneath to bottom slot)
    if (isMoving && activeEvent?.type === "send-to-back") {
      setLiveZ(45);
      const startArcY = clampNum(activeEvent.arcY, -24, 24);
      const outEase: [number, number, number, number] = [0.22, 0.9, 0.32, 1];
      const outDur = 0.23;

      const p1 = Promise.all([
        animate(mvX, -238, { duration: outDur, ease: outEase }),
        animate(mvY, startArcY - 14, { duration: outDur, ease: outEase }),
        animate(mvRotate, -14, { duration: outDur, ease: outEase }),
        animate(mvScale, 0.9, { duration: outDur, ease: outEase }),
      ]);

      p1.then(() => {
        if (animRunIdRef.current !== runId) return;
        // Card has completely cleared the deck edge -> slip cleanly behind stack with ZERO overlap pop!
        setLiveZ(2);
        const tuckSpring = {
          type: "spring" as const,
          stiffness: 185,
          damping: 23,
          mass: 0.9,
        };
        animate(mvX, pose.x, tuckSpring);
        // Curve slightly downward on the return leg for a natural elliptical loop
        animate(mvY, [mvY.get(), pose.y + 10, pose.y], {
          duration: 0.34,
          times: [0, 0.45, 1],
          ease: [0.22, 1, 0.36, 1],
        });
        animate(mvRotate, pose.rotate, tuckSpring);
        animate(mvScale, pose.scale, tuckSpring);
      });
      return;
    }

    // 2. BOTTOM -> TOP: Human pull-from-back arc (slides out right from underneath, lifts over top, lands softly)
    if (isMoving && activeEvent?.type === "pull-to-front") {
      setLiveZ(2);
      const startArcY = clampNum(activeEvent.arcY, -24, 24);
      const outEase: [number, number, number, number] = [0.22, 0.9, 0.32, 1];
      const outDur = 0.23;

      const p1 = Promise.all([
        animate(mvX, 238, { duration: outDur, ease: outEase }),
        animate(mvY, startArcY + 18, { duration: outDur, ease: outEase }),
        animate(mvRotate, 13, { duration: outDur, ease: outEase }),
        animate(mvScale, 0.92, { duration: outDur, ease: outEase }),
      ]);

      p1.then(() => {
        if (animRunIdRef.current !== runId) return;
        // Card has completely cleared the right edge -> lift cleanly OVER the top!
        setLiveZ(45);
        const landSpring = {
          type: "spring" as const,
          stiffness: 195,
          damping: 23,
          mass: 0.86,
        };
        animate(mvX, 0, landSpring);
        // Gentle over-the-top crest before cushioning smoothly onto front
        animate(mvY, [mvY.get(), -10, 0], {
          duration: 0.34,
          times: [0, 0.45, 1],
          ease: [0.22, 1, 0.36, 1],
        });
        animate(mvRotate, 0, landSpring);
        animate(mvScale, 1, landSpring);
      });
      return;
    }

    // 3. ADJACENT CARD COUNTER-SWAY: Gentle organic room-making sway so both cards clear cleanly
    if (isCounter && activeEvent) {
      setLiveZ(pose.zIndex);
      const swayX = activeEvent.type === "send-to-back" ? 20 : -20;
      const swayRot = activeEvent.type === "send-to-back" ? 2.2 : -2.2;
      animate(mvX, [mvX.get(), swayX, pose.x], {
        duration: 0.48,
        times: [0, 0.42, 1],
        ease: [0.22, 1, 0.36, 1],
      });
      animate(mvY, pose.y, { type: "spring", stiffness: 210, damping: 24, mass: 0.85 });
      animate(mvRotate, [mvRotate.get(), swayRot, pose.rotate], {
        duration: 0.48,
        times: [0, 0.42, 1],
        ease: [0.22, 1, 0.36, 1],
      });
      animate(mvScale, pose.scale, { type: "spring", stiffness: 210, damping: 24, mass: 0.85 });
      return;
    }

    // 4. STANDARD STACK RE-SEAT: Smooth organic spring settle for remaining cards
    setLiveZ(pose.zIndex);
    const settleSpring = {
      type: "spring" as const,
      stiffness: 215,
      damping: 25,
      mass: 0.86,
    };
    animate(mvX, pose.x, settleSpring);
    animate(mvY, pose.y, settleSpring);
    animate(mvRotate, pose.rotate, settleSpring);
    animate(mvScale, pose.scale, settleSpring);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offset, transitionEvent?.seq, prefersReduced]);

  // Combine live underneath-stack breathing parallax when user is dragging the front card
  const finalY = useTransform([mvY, underneathLiftY], ([baseY, lift]) =>
    offset === 1 ? (baseY as number) + (lift as number) : (baseY as number)
  );
  const finalScale = useTransform([mvScale, underneathLiftScale], ([baseS, lift]) =>
    offset === 1 ? (baseS as number) + (lift as number) : (baseS as number)
  );
  const finalRotate = useTransform(
    [mvRotate, wristTilt, underneathStraighten],
    ([baseR, dragR, straightR]) => {
      if (isDragging) return dragR as number;
      if (offset === 1) return (baseR as number) + (straightR as number);
      return baseR as number;
    }
  );

  return (
    <motion.div
      drag={isFront}
      dragConstraints={{ left: -88, right: 88, top: -24, bottom: 24 }}
      dragElastic={0.14}
      onDragStart={() => {
        setIsDragging(true);
        onDragStart();
      }}
      onDrag={(_, info) => {
        frontDragX.set(info.offset.x);
        onDragMove(Math.hypot(info.offset.x, info.offset.y));
      }}
      onDragEnd={(_, info) => {
        // Hand off exact live wrist-tilt angle into mvRotate before releasing so there is ZERO rotation jump
        mvRotate.set(wristTilt.get());
        setIsDragging(false);
        animate(frontDragX, 0, { type: "spring", stiffness: 260, damping: 26 });

        const { x: ox, y: oy } = info.offset;
        const { x: vx } = info.velocity;
        const dist = Math.hypot(ox, oy);

        // Pure vertical scroll swipe -> gently scroll page & cushion card back
        const isPureVertical = Math.abs(oy) > 22 && Math.abs(ox) < 13;
        const triggeredLeft = !isPureVertical && (ox < -26 || vx < -150 || (dist > 32 && ox < -14));
        const triggeredRight = !isPureVertical && (ox > 26 || vx > 150 || (dist > 32 && ox > 14));

        if (!triggeredLeft && !triggeredRight) {
          // Released gently without flipping -> cushion smoothly back to resting center
          const snapSpring = { type: "spring" as const, stiffness: 280, damping: 26, mass: 0.8 };
          animate(mvX, 0, snapSpring);
          animate(mvY, 0, snapSpring);
          animate(mvRotate, 0, snapSpring);
          animate(mvScale, 1, snapSpring);
        }

        onDragRelease(ox, oy, vx);
      }}
      onPointerDown={isFront ? onHoldStart : undefined}
      onPointerUp={isFront ? onHoldEnd : undefined}
      onPointerCancel={isFront ? onHoldCancel : undefined}
      whileDrag={{ scale: 1.015, cursor: "grabbing" }}
      style={{
        x: mvX,
        y: isFront ? mvY : finalY,
        rotate: isFront ? (isDragging ? wristTilt : mvRotate) : finalRotate,
        scale: isFront ? mvScale : finalScale,
        zIndex: liveZ,
        transformOrigin: "50% 85%",
        backgroundColor: "var(--lab-tile-open-bg)",
        filter: offset > 0 ? `brightness(${pose.brightness})` : undefined,
        borderColor:
          isFront && isHolding
            ? "var(--torch-blue)"
            : isFront
              ? "var(--border-glass-strong)"
              : "var(--border-glass)",
        boxShadow: isFront
          ? isDragging
            ? "0 22px 44px -12px rgba(0, 0, 0, 0.62)"
            : "0 16px 34px -12px rgba(0, 0, 0, 0.52)"
          : "0 10px 22px -12px rgba(0, 0, 0, 0.42)",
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

  const frontDragX = useMotionValue(0);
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
              frontDragX={frontDragX}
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
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(!prefersReduced);
  const [isHovered, setIsHovered] = useState(false);

  const activeNode = nodes[activeIndex] ?? nodes[0];

  // Auto-advance the live signal along the desktop pipeline ONLY on lg+ viewports
  useEffect(() => {
    if (!isPlaying || isHovered || prefersReduced || nodes.length <= 1) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    let timer: ReturnType<typeof setInterval> | null = null;

    const sync = () => {
      if (mq.matches && !timer) {
        timer = setInterval(() => {
          setActiveIndex((prev) => (prev + 1) % nodes.length);
        }, DWELL_MS);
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
  }, [isPlaying, isHovered, prefersReduced, nodes.length]);

  if (!activeNode) return null;

  const progressPercent =
    nodes.length > 1 ? (activeIndex / (nodes.length - 1)) * 100 : 100;

  const content = (
    <>
      {/* MOBILE (< lg): Instagram-Story Style Sliding Paper-Deck Reader */}
      <MobilePaperStoryPipeline nodes={nodes} title={title} />

      {/* DESKTOP (lg+): Original Interactive Pipeline Slider + 2x2 Grid (untouched) */}
      <div
        className="hidden h-full flex-col justify-between lg:flex"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setIsHovered(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setIsHovered(false);
        }}
      >
      <div>
        {/* Pipeline Header + Live Flow Play/Pause Control */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10.5px] uppercase tracking-widest text-[var(--fg-muted)]">
              {"// Live Signal Flow · Drag slider or click any stage"}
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
          <div className="group/slider relative flex h-8 items-center">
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
                  <span className="truncate">
                    0{idx + 1}
                    <span className="hidden sm:inline"> · {LAYER_META[n.layer].badge}</span>
                  </span>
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
    </>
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
