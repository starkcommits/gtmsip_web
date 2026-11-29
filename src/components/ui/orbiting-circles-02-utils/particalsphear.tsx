import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  z: number;
  baseColor: string;
  size: number;
}

export default function ParticleSphereAnimation() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const updateSize = () => {
      if (!canvas || !canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || 580;
      height = rect.height || 580;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    // 2,600 particles for high density matching the 21st.dev reference
    const PARTICLE_COUNT = 2600;
    const particles: Particle[] = [];

    const colorPalette = [
      "rgba(96, 165, 250, ",  // Sky Blue
      "rgba(56, 189, 248, ",  // Light Cyan
      "rgba(37, 99, 235, ",   // Royal Blue
      "rgba(147, 197, 253, ", // Pale Blue
      "rgba(255, 255, 255, ", // Pure White highlight
      "rgba(34, 211, 238, ",  // Vivid Cyan
    ];

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = 1 - (i / (PARTICLE_COUNT - 1)) * 2; // -1 to 1
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      // Slight random variation in size
      const isWhite = i % 18 === 0;
      const color = isWhite
        ? "rgba(255, 255, 255, "
        : colorPalette[i % (colorPalette.length - 1)];

      particles.push({
        x,
        y,
        z,
        baseColor: color,
        size: isWhite ? 1.6 : 1.1 + Math.random() * 0.5,
      });
    }

    let rotY = 0;
    const rotX = 0.28; // Tilted toward the viewer for 3D globe angle

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      rotY += 0.003;

      const sphereRadius = Math.min(width, height) * 0.46;
      const cx = width / 2;
      const cy = height / 2;
      const fov = 500;

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      // Project particles to 2D
      const projected = [];

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Rotate Y
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;

        // Rotate X
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const distance = fov + z2 * sphereRadius;
        const scale = fov / Math.max(distance, 1);

        const projX = cx + x1 * sphereRadius * scale;
        const projY = cy + y2 * sphereRadius * scale;

        projected.push({
          x: projX,
          y: projY,
          z: z2,
          color: p.baseColor,
          size: p.size,
          scale,
        });
      }

      // Sort by depth (back to front)
      projected.sort((a, b) => a.z - b.z);

      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];

        // Depth from 0 (back) to 1 (front)
        const depthNorm = (p.z + 1) / 2;
        const alpha = Math.max(0.12, Math.min(1, 0.16 + depthNorm * 0.84));
        const radius = Math.max(0.7, p.size * (0.8 + depthNorm * 1.5) * p.scale);

        ctx.fillStyle = `${p.color}${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();

        // Subtle glow for closest foreground particles
        if (depthNorm > 0.82) {
          ctx.fillStyle = `${p.color}${alpha * 0.28})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, radius * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", updateSize);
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
