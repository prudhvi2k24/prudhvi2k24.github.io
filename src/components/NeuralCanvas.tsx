"use client";
import { useEffect, useRef } from "react";

interface Node {
  x: number; y: number; vx: number; vy: number; r: number;
}

export default function NeuralCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -999, y: -999 });
  const nodes = useRef<Node[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const N = 65, DIST = 145, MRAD = 110, SPD = 0.38;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    nodes.current = Array.from({ length: N }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * SPD,
      vy: (Math.random() - 0.5) * SPD,
      r: Math.random() * 1.8 + 0.8,
    }));

    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", onMove);

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const ns = nodes.current, m = mouse.current;

      for (const n of ns) {
        const dx = n.x - m.x, dy = n.y - m.y;
        const d = Math.hypot(dx, dy);
        if (d < MRAD && d > 0) {
          const f = ((MRAD - d) / MRAD) * 0.45;
          n.vx += (dx / d) * f;
          n.vy += (dy / d) * f;
        }
        n.vx *= 0.985; n.vy *= 0.985;
        const spd = Math.hypot(n.vx, n.vy);
        if (spd > 1.4) { n.vx = (n.vx / spd) * 1.4; n.vy = (n.vy / spd) * 1.4; }
        if (spd > 0 && spd < SPD * 0.4) { n.vx += (n.vx / spd) * 0.01; n.vy += (n.vy / spd) * 0.01; }
        n.x = Math.max(0, Math.min(canvas.width, n.x + n.vx));
        n.y = Math.max(0, Math.min(canvas.height, n.y + n.vy));
        if (n.x <= 0 || n.x >= canvas.width) n.vx *= -1;
        if (n.y <= 0 || n.y >= canvas.height) n.vy *= -1;
      }

      for (let i = 0; i < ns.length; i++) {
        for (let j = i + 1; j < ns.length; j++) {
          const dx = ns[i].x - ns[j].x, dy = ns[i].y - ns[j].y;
          const dist = Math.hypot(dx, dy);
          if (dist < DIST) {
            const a = (1 - dist / DIST) * 0.35;
            const g = ctx.createLinearGradient(ns[i].x, ns[i].y, ns[j].x, ns[j].y);
            g.addColorStop(0, `rgba(99,102,241,${a})`);
            g.addColorStop(1, `rgba(34,211,238,${a})`);
            ctx.beginPath();
            ctx.moveTo(ns[i].x, ns[i].y);
            ctx.lineTo(ns[j].x, ns[j].y);
            ctx.strokeStyle = g;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      for (const n of ns) {
        const ratio = n.x / canvas.width;
        const r = Math.round(99 + (34 - 99) * ratio);
        const g = Math.round(102 + (211 - 102) * ratio);
        const b = Math.round(241 + (238 - 241) * ratio);
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},0.85)`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * 3.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r},${g},${b},0.07)`;
        ctx.fill();
      }

      raf.current = requestAnimationFrame(tick);
    };
    tick();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }} />;
}
