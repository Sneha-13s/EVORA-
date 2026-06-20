import { useEffect, useRef } from "react";

export function FlowingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animFrame: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const blobs = [
      { x: 0.2, y: 0.3, r: 0.45, ox: 0.08, oy: 0.06, speed: 0.0004, color: "#4c1d95" },
      { x: 0.75, y: 0.6, r: 0.4, ox: 0.07, oy: 0.09, speed: 0.0003, color: "#312e81" },
      { x: 0.5, y: 0.8, r: 0.35, ox: 0.06, oy: 0.05, speed: 0.0005, color: "#6d28d9" },
      { x: 0.85, y: 0.15, r: 0.3, ox: 0.05, oy: 0.07, speed: 0.0006, color: "#7c3aed" },
      { x: 0.1, y: 0.75, r: 0.28, ox: 0.04, oy: 0.06, speed: 0.0004, color: "#5b21b6" },
    ];

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = "#06040f";
      ctx.fillRect(0, 0, w, h);

      blobs.forEach((blob, i) => {
        const bx = (blob.x + Math.sin(t * blob.speed * 1000 + i * 1.3) * blob.ox) * w;
        const by = (blob.y + Math.cos(t * blob.speed * 1000 + i * 0.9) * blob.oy) * h;
        const br = blob.r * Math.min(w, h);

        const grad = ctx.createRadialGradient(bx, by, 0, bx, by, br);
        grad.addColorStop(0, blob.color + "55");
        grad.addColorStop(0.4, blob.color + "28");
        grad.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      });

      // Silk highlight streaks
      const streaks = [
        { x1: 0.1, y1: 0.2, x2: 0.6, y2: 0.5, phase: 0 },
        { x1: 0.4, y1: 0.1, x2: 0.9, y2: 0.7, phase: 1.5 },
        { x1: 0.0, y1: 0.6, x2: 0.5, y2: 0.9, phase: 3.0 },
      ];

      streaks.forEach((s, i) => {
        const progress = (Math.sin(t * 0.0004 + s.phase) + 1) / 2;
        const x1 = (s.x1 + Math.sin(t * 0.0003 + i) * 0.05) * w;
        const y1 = (s.y1 + Math.cos(t * 0.0002 + i) * 0.05) * h;
        const x2 = (s.x2 + Math.sin(t * 0.0003 + i + 2) * 0.05) * w;
        const y2 = (s.y2 + Math.cos(t * 0.0002 + i + 2) * 0.05) * h;

        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(progress * 0.4, `rgba(167, 139, 250, ${0.06 * progress})`);
        grad.addColorStop(progress, `rgba(196, 181, 253, ${0.12 * progress})`);
        grad.addColorStop(Math.min(1, progress + 0.3), `rgba(139, 92, 246, ${0.05 * progress})`);
        grad.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(
          x1 + (x2 - x1) * 0.3 + Math.sin(t * 0.0005 + i) * 80,
          y1 + (y2 - y1) * 0.2,
          x1 + (x2 - x1) * 0.7,
          y2 - (y2 - y1) * 0.3 + Math.cos(t * 0.0004 + i) * 60,
          x2,
          y2
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = 60 + Math.sin(t * 0.0003 + i) * 20;
        ctx.stroke();
      });

      // Subtle noise grain overlay via tiny dots
      ctx.globalAlpha = 0.018;
      for (let j = 0; j < 80; j++) {
        const nx = Math.random() * w;
        const ny = Math.random() * h;
        ctx.fillStyle = "#a78bfa";
        ctx.fillRect(nx, ny, 1, 1);
      }
      ctx.globalAlpha = 1;

      t++;
      animFrame = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ zIndex: 0 }}
    />
  );
}
