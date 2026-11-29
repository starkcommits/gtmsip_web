import React, { useEffect, useMemo, useRef } from "react";

const PARTICLE_COUNT = 9000;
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
  color: string;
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
    points.push({ x: Z, y: R, z: p, color: COLORS[colorIndex] });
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
    const ctx = canvas.getContext("2d", { alpha: true, willReadFrequently: false });
    if (!ctx) return;

    const CANVAS_SIZE = 575;
    canvas.width = CANVAS_SIZE;
    canvas.height = CANVAS_SIZE;
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const animate = () => {
      ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
      angleRef.current += 0.003;
      ctx.save();
      ctx.translate(CANVAS_SIZE / 2, CANVAS_SIZE / 2);

      const projected = points.map((p) => {
        const cos = Math.cos(angleRef.current);
        const sin = Math.sin(angleRef.current);
        const rotX = p.x * cos - p.z * sin;
        const rotZ = p.x * sin + p.z * cos;
        const normZ = (rotZ + RADIUS) / (2 * RADIUS);
        const distFromCenter = Math.sqrt(rotX * rotX + p.y * p.y);
        const normDist = Math.min(distFromCenter / RADIUS, 1);
        const opacity =
          Math.max(0.1, Math.pow(normDist, 3) * 0.8) * (0.4 + 0.6 * normZ);
        const size = (0.4 + 0.8 * normZ) * 1.5;

        return {
          x: rotX,
          y: p.y,
          z: rotZ,
          color: p.color,
          opacity,
          size,
        };
      });

      projected.sort((a, b) => a.z - b.z);

      projected.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();
      });

      ctx.globalAlpha = 1;
      ctx.restore();
      animFrameRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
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
