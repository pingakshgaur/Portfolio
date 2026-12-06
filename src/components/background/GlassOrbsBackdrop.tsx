"use client";

import React from "react";
import { useStudioUI } from "@/components/navigation/StudioProvider";
import { cn } from "@/lib/utils";

export function GlassOrbsBackdrop() {
  const { theme } = useStudioUI();
  const isLight = theme === "light";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-Right Metallic Chrome Orb (refracts beautifully behind right glass cards) */}
      <div
        className={cn(
          "glass-orb-float-1 absolute -top-20 right-[6%] h-[340px] w-[340px] rounded-full",
          isLight
            ? "opacity-80 lg:shadow-[0_30px_90px_rgba(15,23,42,0.36)]"
            : "opacity-75 lg:shadow-[0_0_90px_rgba(255,255,255,0.14)]"
        )}
        style={{
          background: isLight
            ? "radial-gradient(circle at 30% 28%, #e2e8f0 0%, #64748b 34%, #1e293b 70%, #09090b 100%)"
            : "radial-gradient(circle at 30% 28%, #f8fafc 0%, #94a3b8 28%, #334155 62%, #09090b 100%)",
        }}
      />

      {/* Mid-Left Subtle Metallic Ring (peeks behind the left profile glass slab) */}
      <div
        className={cn(
          "glass-orb-float-2 absolute top-[38%] -left-24 h-[300px] w-[300px] rounded-full",
          isLight
            ? "opacity-75 lg:shadow-[inset_6px_6px_20px_rgba(255,255,255,0.8),inset_-6px_-6px_20px_rgba(9,9,11,0.45),0_0_60px_rgba(15,23,42,0.28)]"
            : "opacity-65 lg:shadow-[inset_6px_6px_22px_rgba(255,255,255,0.45),0_0_70px_rgba(255,255,255,0.12)]"
        )}
        style={{
          border: isLight
            ? "26px solid rgba(30, 41, 59, 0.62)"
            : "26px solid rgba(226, 232, 240, 0.28)",
        }}
      />

      {/* Lower-Right Sculpted Chrome Torus Ring (inspired by frosted glass mockup) */}
      <div
        className={cn(
          "glass-orb-float-3 absolute right-[14%] bottom-[-90px] h-[360px] w-[360px] rounded-full",
          isLight
            ? "opacity-80 lg:shadow-[inset_-8px_-8px_24px_rgba(0,0,0,0.5),inset_8px_8px_24px_rgba(226,232,240,0.85),0_20px_80px_rgba(15,23,42,0.32)]"
            : "opacity-70 lg:shadow-[inset_-8px_-8px_24px_rgba(0,0,0,0.8),inset_8px_8px_26px_rgba(255,255,255,0.5),0_0_90px_rgba(148,163,184,0.16)]"
        )}
        style={{
          border: isLight
            ? "34px solid rgba(15, 23, 42, 0.58)"
            : "34px solid rgba(203, 213, 225, 0.26)",
        }}
      />

      {/* Small Crisp Floating Pearl Sphere */}
      <div
        className={cn(
          "glass-orb-float-4 absolute top-[54%] right-[3%] h-[84px] w-[84px] rounded-full",
          isLight
            ? "opacity-90 lg:shadow-[0_14px_32px_rgba(15,23,42,0.35)]"
            : "opacity-85 lg:shadow-[0_0_36px_rgba(255,255,255,0.22)]"
        )}
        style={{
          background: isLight
            ? "radial-gradient(circle at 32% 28%, #f1f5f9 0%, #475569 45%, #0f172a 100%)"
            : "radial-gradient(circle at 32% 28%, #ffffff 0%, #cbd5e1 32%, #475569 70%, #09090b 100%)",
        }}
      />
    </div>
  );
}
