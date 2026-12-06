import React from "react";

/**
 * Pure zero-JS Server Component: renders the 4 sculptural chrome orbs & rotating torus rings
 * behind the frosted glass slabs. Theme colors, desktop shadows, mobile static mode, and
 * perf-lite hiding are handled 100% in CSS (globals.css) — zero hydration or re-render cost.
 */
export function GlassOrbsBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden [contain:strict]"
    >
      {/* Top-Right Metallic Chrome Orb */}
      <div className="glass-orb-float-1 glass-orb-1 absolute -top-20 right-[6%] h-[340px] w-[340px] rounded-full" />

      {/* Mid-Left Subtle Metallic Ring */}
      <div className="glass-orb-float-2 glass-orb-2 absolute top-[38%] -left-24 h-[300px] w-[300px] rounded-full" />

      {/* Lower-Right Sculpted Chrome Torus Ring */}
      <div className="glass-orb-float-3 glass-orb-3 absolute right-[14%] bottom-[-90px] h-[360px] w-[360px] rounded-full" />

      {/* Small Crisp Floating Pearl Sphere */}
      <div className="glass-orb-float-4 glass-orb-4 absolute top-[54%] right-[3%] h-[84px] w-[84px] rounded-full" />
    </div>
  );
}
