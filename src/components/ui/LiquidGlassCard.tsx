"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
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
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const liquidSheen = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, var(--sheen-color), transparent 70%)`;

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current || !interactive) return;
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
    <motion.section
      id={id}
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ type: "spring", stiffness: 150, damping: 22, mass: 0.9 }}
      className={cn(
        "relative overflow-hidden rounded-[22px] transition-colors duration-300",
        variantClass,
        className
      )}
    >
      {interactive && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[22px] transition-opacity duration-500"
          style={{
            background: liquidSheen,
            opacity: hovered ? 1 : 0,
          }}
        />
      )}
      <div className="relative z-10">{children}</div>
    </motion.section>
  );
}
