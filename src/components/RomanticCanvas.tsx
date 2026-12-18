'use client';

import { useEffect, useRef } from 'react';

interface Petal {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  color: string;
}

interface HeartSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const HEART_COLORS = ['#fb7185', '#fda4af', '#fecdd3', '#fde68a', '#f43f5e'];

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + size * 0.35);
  ctx.bezierCurveTo(x, y, x - size * 0.65, y, x - size * 0.65, y + size * 0.4);
  ctx.bezierCurveTo(x - size * 0.65, y + size * 0.8, x, y + size * 1.1, x, y + size * 1.35);
  ctx.bezierCurveTo(x, y + size * 1.1, x + size * 0.65, y + size * 0.8, x + size * 0.65, y + size * 0.4);
  ctx.bezierCurveTo(x + size * 0.65, y, x, y, x, y + size * 0.35);
  ctx.closePath();
  ctx.fill();
}

export function RomanticCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    const petals: Petal[] = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 6 + Math.random() * 9,
      vx: -0.35 + Math.random() * 0.7,
      vy: 0.4 + Math.random() * 0.75,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.028,
      color:
        Math.random() > 0.45
          ? 'rgba(244, 63, 94, 0.36)'
          : 'rgba(253, 164, 175, 0.34)',
    }));

    const sparks: HeartSpark[] = [];
    let lastMove = 0;

    const spawnHearts = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.5 + Math.random() * 1.8;
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.85,
          life: 0,
          maxLife: 32 + Math.random() * 24,
          size: 4 + Math.random() * 5,
          color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
        });
      }
      if (sparks.length > 120) sparks.splice(0, sparks.length - 120);
    };

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMove < 45) return;
      lastMove = now;
      spawnHearts(e.clientX, e.clientY, 1);
    };

    const onDown = (e: PointerEvent) => {
      spawnHearts(e.clientX, e.clientY, 7);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });

    let t = 0;
    const render = () => {
      t += 0.015;
      ctx.clearRect(0, 0, w, h);

      for (const p of petals) {
        p.x += p.vx + Math.sin(t + p.rot) * 0.4;
        p.y += p.vy;
        p.rot += p.vRot;
        if (p.y > h + 24) {
          p.y = -24;
          p.x = Math.random() * w;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.life += 1;
        if (s.life >= s.maxLife) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = 1 - s.life / s.maxLife;
        ctx.fillStyle = s.color;
        drawHeart(ctx, s.x, s.y, s.size);
        ctx.restore();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
