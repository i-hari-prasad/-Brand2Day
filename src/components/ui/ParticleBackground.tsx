"use client";

import { useEffect, useRef } from "react";

export function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const particles: { x: number; y: number; z: number; vx: number; vy: number; size: number }[] = [];
    const numParticles = 100;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width - width / 2,
        y: Math.random() * height - height / 2,
        z: Math.random() * 1000 + 100, // Depth
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        size: Math.random() * 2 + 1,
      });
    }

    let animationFrameId: number;

    const render = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;

      particles.forEach((p) => {
        // Move particles forward
        p.z -= 2;

        // Reset if too close
        if (p.z <= 0) {
          p.z = 1000;
          p.x = (Math.random() - 0.5) * width * 2;
          p.y = (Math.random() - 0.5) * height * 2;
        }

        // Project 3D to 2D
        const fl = 300; // Focal length
        const scale = fl / (fl + p.z);
        const x2d = cx + p.x * scale;
        const y2d = cy + p.y * scale;

        // Draw particle
        ctx.beginPath();
        ctx.arc(x2d, y2d, p.size * scale * 2, 0, Math.PI * 2);
        
        // Add glow based on depth
        const opacity = Math.max(0, 1 - p.z / 1000);
        ctx.fillStyle = `rgba(255, 0, 51, ${opacity})`;
        ctx.fill();
        
        // Sometimes draw lines to close particles
        particles.forEach((p2) => {
           const dist = Math.sqrt(Math.pow(p.x - p2.x, 2) + Math.pow(p.y - p2.y, 2) + Math.pow(p.z - p2.z, 2));
           if (dist < 150) {
               const scale2 = fl / (fl + p2.z);
               const x2d2 = cx + p2.x * scale2;
               const y2d2 = cy + p2.y * scale2;
               
               ctx.beginPath();
               ctx.moveTo(x2d, y2d);
               ctx.lineTo(x2d2, y2d2);
               ctx.strokeStyle = `rgba(255, 0, 51, ${opacity * 0.2})`;
               ctx.lineWidth = 0.5;
               ctx.stroke();
           }
        });
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen z-0"
    />
  );
}
