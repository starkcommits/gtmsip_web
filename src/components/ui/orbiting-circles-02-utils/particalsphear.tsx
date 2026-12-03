import React, { useEffect, useMemo, useRef } from "react";

const PARTICLE_COUNT = 2400;
const RADIUS = 275;
const COLORS = [
  "#ea580c",
  "#d97706",
  "#84cc16",
  "#f1f5f9",
  "#94a3b8",
  "#2563eb",
  "#3b82f6",
  "#60a5fa",
  "#f97316",
];

interface Point3D {
  x: number;
  y: number;
  z: number;
  colorIndex: number;
}

function generateSpherePoints(count: number): Point3D[] {
  const points: Point3D[] = [];
  for (let i = 0; i < count; i++) {
    const o = Math.random() * 2 - 1;
    const D = Math.random() * 2 * Math.PI;
    const H = Math.sqrt(1 - o * o);
    const x = RADIUS * (0.97 + Math.random() * 0.06);
    const Z = x * H * Math.cos(D);
    const R = x * H * Math.sin(D);
    const p = x * o;
    let colorIndex: number;
    const J = (R + RADIUS) / (2 * RADIUS);
    if (Math.random() > 0.9) {
      colorIndex = 7;
    } else if (J > 0.6) {
      colorIndex = Math.floor(Math.random() * 3);
    } else if (J < 0.4) {
      colorIndex = 3 + Math.floor(Math.random() * 3);
    } else {
      colorIndex = Math.floor(Math.random() * COLORS.length);
    }
    points.push({ x: Z, y: R, z: p, colorIndex });
  }
  return points;
}

export default function ParticleSphereAnimation({
  className,
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const points = useMemo(() => generateSpherePoints(PARTICLE_COUNT), []);
  const angleRef = useRef<number>(0);
  const animFrameRef = useRef<number | undefined>(undefined);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const CANVAS_SIZE = 575;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "medium";

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = isVisible;
        isVisible = entry.isIntersecting;
        if (!wasVisible && isVisible && !animFrameRef.current) {
          animFrameRef.current = requestAnimationFrame(animate);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reusable buffers to eliminate per-frame garbage collection
    const buckets: { x: number; y: number; size: number }[][] = Array.from(
      { length: COLORS.length },
      () => []
    );

    const drawFrame = () => {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      ctx.save();
      ctx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);

      const cos = Math.cos(angleRef.current);
      const sin = Math.sin(angleRef.current);

      // Clear buckets
      for (let i = 0; i < COLORS.length; i++) {
        buckets[i].length = 0;
      }

      // Project points and group by color
      const len = points.length;
      for (let i = 0; i < len; i++) {
        const p = points[i];
        const rotX = p.x * cos - p.z * sin;
        const rotZ = p.x * sin + p.z * cos;
        const normZ = (rotZ + RADIUS) / (2 * RADIUS);
        const size = (0.4 + 0.8 * normZ) * 1.5;

        buckets[p.colorIndex].push({ x: rotX, y: p.y, size });
      }

      // Batch draw each color with a single path (9 draw calls vs 9,000!)
      for (let c = 0; c < COLORS.length; c++) {
        const items = buckets[c];
        if (items.length === 0) continue;

        ctx.fillStyle = COLORS[c];
        ctx.beginPath();
        for (let j = 0; j < items.length; j++) {
          const it = items[j];
          ctx.moveTo(it.x + it.size, it.y);
          ctx.arc(it.x, it.y, it.size, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      ctx.restore();
    };

    const animate = () => {
      if (!isVisible || reducedMotion) {
        animFrameRef.current = undefined;
        return;
      }

      angleRef.current += 0.003;
      drawFrame();
      animFrameRef.current = requestAnimationFrame(animate);
    };

    if (reducedMotion) {
      drawFrame();
    } else {
      animFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      observer.disconnect();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [points]);

  return (
    <div className={`mx-auto w-full ${className || ""}`}>
      <canvas
        ref={canvasRef}
        className="rounded-full select-none pointer-events-none w-full h-auto mx-auto max-w-[575px]"
        width={575}
        height={575}
      />
    </div>
  );
}
