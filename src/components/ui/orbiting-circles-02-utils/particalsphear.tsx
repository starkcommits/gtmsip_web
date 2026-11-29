import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  color: string;
}

export default function ParticleSphereAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 300);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener("resize", handleResize);

    // Generate points on sphere using Fibonacci spiral
    const PARTICLE_COUNT = 380;
    const particles: Particle[] = [];
    const colors = [
      "rgba(139, 92, 246, ",  // Brand violet
      "rgba(167, 139, 250, ", // Brand light violet
      "rgba(34, 211, 238, ",  // Cyan
      "rgba(255, 255, 255, ", // Bright white accent
    ];

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      particles.push({
        x,
        y,
        z,
        color: colors[i % colors.length],
      });
    }

    let rotX = 0.2;
    let rotY = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotY += 0.0035;
      rotX = 0.25 + Math.sin(rotY * 0.5) * 0.08;

      const sphereRadius = Math.min(width, height) * 0.44;
      const cx = width / 2;
      const cy = height / 2;
      const fov = 420;

      // Project and sort particles by depth (Z-index painter's algorithm)
      const projected = particles.map((p) => {
        // Rotate around Y
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;

        // Rotate around X
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const distance = fov + z2 * sphereRadius;
        const scale = fov / Math.max(distance, 1);

        const projX = cx + x1 * sphereRadius * scale;
        const projY = cy + y2 * sphereRadius * scale;

        return {
          x: projX,
          y: projY,
          z: z2,
          color: p.color,
          scale,
        };
      });

      // Draw furthest particles first
      projected.sort((a, b) => a.z - b.z);

      for (const p of projected) {
        // Normalize depth from -1 (back) to 1 (front)
        const depthNorm = (p.z + 1) / 2;
        const alpha = Math.max(0.12, Math.min(1, 0.15 + depthNorm * 0.85));
        const radius = Math.max(0.8, (0.8 + depthNorm * 2.2) * p.scale);

        ctx.fillStyle = `${p.color}${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Extra glow for foreground particles
        if (depthNorm > 0.75) {
          ctx.fillStyle = `${p.color}${alpha * 0.35})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 2.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block"
      style={{ pointerEvents: "none" }}
    />
  );
}
