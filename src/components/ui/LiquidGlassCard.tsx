"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

interface LiquidGlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "bright" | "recessed";
  interactive?: boolean;
  id?: string;
}

export function LiquidGlassCard({
  children,
  className,
  variant = "default",
  interactive = true,
  id,
}: LiquidGlassCardProps) {
  const { particlesEnabled } = useStudioUI();
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const liquidSheen = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, var(--sheen-color), transparent 70%)`;

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!ref.current || !interactive || !particlesEnabled || e.pointerType !== "mouse") return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const variantClass =
    variant === "bright"
      ? "liquid-glass-bright"
      : variant === "recessed"
        ? "liquid-glass-recessed"
        : "liquid-glass";

  return (
    <section
      id={id}
      ref={ref}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") setHovered(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") setHovered(false);
      }}
      className={cn(
        "relative overflow-hidden rounded-[22px] transition-colors duration-300 [contain:layout_style]",
        variantClass,
        className
      )}
    >
      {interactive && particlesEnabled && hovered && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="pointer-events-none absolute -inset-px rounded-[22px]"
          style={{
            background: liquidSheen,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
