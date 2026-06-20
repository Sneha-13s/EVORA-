import { useEffect, useRef } from "react";

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  opacity: number;
  speed: number;
  color: string;
}

const RIPPLE_COLORS = [
  "139,92,246",
  "109,40,217",
  "167,139,250",
  "99,60,220",
];

export function WaterBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripplesRef = useRef<Ripple[]>([]);
  const mouseRef = useRef({ x: -1, y: -1 });
  const lastRippleRef = useRef(0);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const addRipple = (x: number, y: number, large = false) => {
      const color = RIPPLE_COLORS[Math.floor(Math.random() * RIPPLE_COLORS.length)];
      ripplesRef.current.push({
        x, y,
        radius: 0,
        maxRadius: large ? 180 + Math.random() * 80 : 60 + Math.random() * 60,
        opacity: large ? 0.55 : 0.45,
        speed: large ? 1.8 : 2.2 + Math.random() * 1.2,
        color,
      });
      // keep max 28 ripples
      if (ripplesRef.current.length > 28) ripplesRef.current.shift();
    };

    // Spawn ambient ripples on idle
    const spawnAmbient = () => {
      const w = canvas.width;
      const h = canvas.height;
      addRipple(Math.random() * w, Math.random() * h, true);
    };
    const ambientInterval = setInterval(spawnAmbient, 2200);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      const now = Date.now();
      if (now - lastRippleRef.current > 55) {
        addRipple(e.clientX, e.clientY);
        lastRippleRef.current = now;
      }
    };

    const onTouch = (e: TouchEvent) => {
      Array.from(e.touches).forEach((t) => {
        addRipple(t.clientX, t.clientY);
      });
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchmove", onTouch, { passive: true });

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Deep dark base
      ctx.fillStyle = "#080808";
      ctx.fillRect(0, 0, w, h);

      // Subtle standing dark water gradient
      const baseGrad = ctx.createRadialGradient(w * 0.4, h * 0.35, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      baseGrad.addColorStop(0, "rgba(30,10,60,0.35)");
      baseGrad.addColorStop(0.5, "rgba(15,5,35,0.2)");
      baseGrad.addColorStop(1, "transparent");
      ctx.fillStyle = baseGrad;
      ctx.fillRect(0, 0, w, h);

      // Draw ripples
      ripplesRef.current = ripplesRef.current.filter((r) => r.opacity > 0.01);

      ripplesRef.current.forEach((r) => {
        // Outer ring
        const grad = ctx.createRadialGradient(r.x, r.y, r.radius * 0.6, r.x, r.y, r.radius);
        grad.addColorStop(0, `rgba(${r.color},0)`);
        grad.addColorStop(0.7, `rgba(${r.color},${r.opacity * 0.18})`);
        grad.addColorStop(0.88, `rgba(${r.color},${r.opacity * 0.55})`);
        grad.addColorStop(1, `rgba(${r.color},0)`);

        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${r.color},${r.opacity * 0.7})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Glow fill
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();

        // Second inner ring at 60% radius
        if (r.radius > 20) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, r.radius * 0.6, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${r.color},${r.opacity * 0.3})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        // Advance
        r.radius += r.speed;
        r.opacity *= 0.97;
      });

      // Mouse glow
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      if (mx >= 0) {
        const mglow = ctx.createRadialGradient(mx, my, 0, mx, my, 80);
        mglow.addColorStop(0, "rgba(139,92,246,0.10)");
        mglow.addColorStop(1, "transparent");
        ctx.fillStyle = mglow;
        ctx.beginPath();
        ctx.arc(mx, my, 80, 0, Math.PI * 2);
        ctx.fill();
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      clearInterval(ambientInterval);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchmove", onTouch);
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
