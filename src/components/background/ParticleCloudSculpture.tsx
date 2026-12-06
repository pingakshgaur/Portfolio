"use client";

import React, { useEffect, useRef, useState } from "react";
import { useStudioUI } from "@/components/navigation/StudioProvider";

interface CloudParticle {
  x: number;
  y: number;
  z: number;
  tx: number;
  ty: number;
  tz: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  phase: number;
  driftSpeed: number;
  baseSize: number;
}

function assignWaveCloud(particles: CloudParticle[], width: number, height: number) {
  const count = particles.length;
  const spreadX = Math.max(width * 0.42, 340);
  const spreadY = Math.max(height * 0.35, 220);

  const cols = Math.ceil(Math.sqrt(count * (width / Math.max(height, 1))));
  const rows = Math.ceil(count / cols);

  for (let i = 0; i < count; i++) {
    const p = particles[i];
    const col = i % cols;
    const row = Math.floor(i / cols);
    const nx = (col / Math.max(cols - 1, 1) - 0.5) * 2;
    const ny = (row / Math.max(rows - 1, 1) - 0.5) * 2;
    const jitterX = Math.sin(i * 12.9898) * 26;
    const jitterY = Math.cos(i * 78.233) * 22;
    const jitterZ = Math.sin(i * 39.425) * 120;

    p.tx = nx * spreadX + jitterX;
    p.ty =
      ny * spreadY +
      Math.sin(nx * 2.8 + ny * 1.4) * 38 +
      Math.cos(nx * 1.6 - ny * 2.2) * 22 +
      jitterY;
    p.tz = Math.cos(nx * 2.2) * 120 + jitterZ;
  }
}

export function ParticleCloudSculpture() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { particlesEnabled, theme } = useStudioUI();
  const themeRef = useRef(theme);
  const particlesRef = useRef<CloudParticle[]>([]);
  const dimsRef = useRef({ w: 1280, h: 720 });

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!particlesEnabled || !isDesktop) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let hidden = document.hidden;

    const pointer = {
      x: -999,
      y: -999,
      px: -999,
      py: -999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const ripples: { x: number; y: number; r: number; maxR: number }[] = [];

    const initParticles = (w: number, h: number) => {
      const count = w < 768 ? 380 : 760;
      const arr: CloudParticle[] = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * w * 0.7,
        y: (Math.random() - 0.5) * h * 0.7,
        z: (Math.random() - 0.5) * 280,
        tx: 0,
        ty: 0,
        tz: 0,
        ox: 0,
        oy: 0,
        vx: 0,
        vy: 0,
        phase: Math.random() * Math.PI * 2,
        driftSpeed: 0.35 + Math.random() * 0.55,
        baseSize: 0.55 + Math.random() * 0.75,
      }));
      assignWaveCloud(arr, w, h);
      for (const p of arr) {
        p.x = p.tx;
        p.y = p.ty;
        p.z = p.tz;
      }
      particlesRef.current = arr;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      dimsRef.current = { w, h };
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (particlesRef.current.length === 0) {
        initParticles(w, h);
      } else {
        assignWaveCloud(particlesRef.current, w, h);
      }
    };

    resize();

    const onPointerMove = (e: PointerEvent) => {
      const prevX = pointer.px < -500 ? e.clientX : pointer.px;
      const prevY = pointer.py < -500 ? e.clientY : pointer.py;
      pointer.vx = Math.max(-22, Math.min(22, e.clientX - prevX));
      pointer.vy = Math.max(-22, Math.min(22, e.clientY - prevY));
      pointer.px = pointer.x = e.clientX;
      pointer.py = pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, r: 10, maxR: 380 });
    };

    const onVisibilityChange = () => {
      hidden = document.hidden;
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    let time = 0;

    const render = () => {
      animationId = window.requestAnimationFrame(render);
      if (hidden) return;

      const { w, h } = dimsRef.current;
      ctx.clearRect(0, 0, w, h);

      if (!prefersReduced) {
        time += 0.005;
      }

      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].r += 6;
        if (ripples[i].r > ripples[i].maxR) ripples.splice(i, 1);
      }

      const cx = w * 0.5;
      const cy = h * 0.48;
      const rotY = Math.sin(time * 0.38) * 0.2;
      const rotX = Math.cos(time * 0.28) * 0.1;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const fov = 720;
      const parts = particlesRef.current;
      const isLight = themeRef.current === "light";

      for (let i = 0; i < parts.length; i++) {
        const p = parts[i];

        p.x += (p.tx - p.x) * 0.022;
        p.y += (p.ty - p.y) * 0.022;
        p.z += (p.tz - p.z) * 0.022;

        const floatX = Math.sin(time * p.driftSpeed + p.phase) * 12;
        const floatY = Math.cos(time * p.driftSpeed * 0.85 + p.phase) * 10;

        const px3 = p.x + floatX;
        const py3 = p.y + floatY;
        const pz3 = p.z;

        const rx = px3 * cosY - pz3 * sinY;
        const rz1 = pz3 * cosY + px3 * sinY;
        const ry = py3 * cosX - rz1 * sinX;
        const rz = rz1 * cosX + py3 * sinX;

        const scale = fov / (fov + rz + 340);
        const sx = cx + rx * scale;
        const sy = cy + ry * scale;

        if (pointer.active && !prefersReduced) {
          const curX = sx + p.ox;
          const curY = sy + p.oy;
          const dx = curX - pointer.x;
          const dy = curY - pointer.y;
          const dist = Math.hypot(dx, dy) || 1;
          const radius = 175;

          if (dist < radius) {
            const falloff = Math.pow(1 - dist / radius, 2);
            p.vx += (dx / dist) * falloff * 1.2 + pointer.vx * falloff * 0.045;
            p.vy += (dy / dist) * falloff * 1.2 + pointer.vy * falloff * 0.045;
          }
        }

        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const dx = sx + p.ox - rp.x;
          const dy = sy + p.oy - rp.y;
          const dist = Math.hypot(dx, dy) || 1;
          const band = Math.abs(dist - rp.r);
          if (band < 42) {
            const rf = (1 - band / 42) * (1 - rp.r / rp.maxR);
            p.vx += (dx / dist) * rf * 0.9;
            p.vy += (dy / dist) * rf * 0.9;
          }
        }

        p.vx += -p.ox * 0.008;
        p.vy += -p.oy * 0.008;
        p.vx *= 0.954;
        p.vy *= 0.954;
        p.ox += p.vx;
        p.oy += p.vy;

        const fx = sx + p.ox;
        const fy = sy + p.oy;
        if (fx < -20 || fx > w + 20 || fy < -20 || fy > h + 20) continue;

        const disp = Math.hypot(p.ox, p.oy);
        const energy = Math.min(1, disp / 54);
        const depthAlpha = Math.max(0.08, Math.min(0.45, scale * 0.38));
        const alpha = Math.min(0.75, depthAlpha + energy * 0.32);

        // Crisp dark ink particles in Light mode so they show clearly through translucent glass
        if (isLight) {
          const lightAlpha = Math.min(0.92, Math.max(0.35, depthAlpha * 1.4 + energy * 0.45));
          ctx.fillStyle = `rgba(9, 9, 12, ${lightAlpha})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        }

        const radiusPx = p.baseSize * scale * (isLight ? 1.2 : 1) + energy * 0.6;
        ctx.beginPath();
        ctx.arc(fx, fy, radiusPx, 0, Math.PI * 2);
        ctx.fill();
      }

      pointer.vx *= 0.86;
      pointer.vy *= 0.86;
    };

    render();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.cancelAnimationFrame(animationId);
    };
  }, [particlesEnabled, isDesktop]);

  if (!particlesEnabled || !isDesktop) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="particle-cloud-mask pointer-events-none fixed inset-0 z-0 hidden h-full w-full lg:block"
    />
  );
}
