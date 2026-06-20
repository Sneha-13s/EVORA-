import { motion, AnimatePresence } from "motion/react";
import { useEffect, useRef } from "react";

const LETTERS = "Evora".split("");

interface WaveIntroProps {
  visible: boolean;
  onDone: () => void;
}

export function WaveIntro({ visible, onDone }: WaveIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  // Ripple canvas inside the intro
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let t = 0;
    const ripples: { x: number; y: number; r: number; o: number }[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    const spawnCenter = () => {
      const w = canvas.width;
      const h = canvas.height;
      ripples.push({
        x: w * 0.3 + Math.random() * w * 0.4,
        y: h * 0.3 + Math.random() * h * 0.4,
        r: 0, o: 0.6,
      });
      if (ripples.length > 12) ripples.shift();
    };

    const interval = setInterval(spawnCenter, 700);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Base
      ctx.fillStyle = "#060410";
      ctx.fillRect(0, 0, w, h);

      // Slow shifting radial glow
      const cx = w / 2 + Math.sin(t * 0.008) * w * 0.1;
      const cy = h / 2 + Math.cos(t * 0.006) * h * 0.08;
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.6);
      glow.addColorStop(0, "rgba(109,40,217,0.22)");
      glow.addColorStop(0.4, "rgba(79,32,170,0.10)");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const g = ctx.createRadialGradient(rp.x, rp.y, rp.r * 0.5, rp.x, rp.y, rp.r);
        g.addColorStop(0, `rgba(139,92,246,0)`);
        g.addColorStop(0.8, `rgba(139,92,246,${rp.o * 0.3})`);
        g.addColorStop(1, `rgba(139,92,246,0)`);
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(167,139,250,${rp.o * 0.8})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.fillStyle = g;
        ctx.fill();
        rp.r += 2.5;
        rp.o *= 0.965;
        if (rp.o < 0.02) ripples.splice(i, 1);
      }

      t++;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      clearInterval(interval);
    };
  }, [visible]);

  // Notify parent after the animation sequence
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(onDone, 4400);
    return () => clearTimeout(timer);
  }, [visible, onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="wave-intro"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden"
          exit={{ opacity: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } }}
        >
          {/* Liquid canvas background */}
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
          />

          {/* Tagline above */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(0.6rem, 1.5vw, 0.72rem)",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "rgba(167,139,250,0.7)",
              position: "relative",
              zIndex: 1,
              marginBottom: "1.2rem",
            }}
          >
            AI Beauty Platform
          </motion.p>

          {/* Wave letters */}
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              position: "relative",
              zIndex: 1,
            }}
          >
            {LETTERS.map((letter, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 60, rotateX: -90 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  delay: 1.0 + i * 0.11,
                  duration: 0.85,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  fontFamily: "'Pinyon Script', cursive",
                  fontSize: "clamp(5rem, 18vw, 13rem)",
                  fontWeight: 400,
                  letterSpacing: "0.04em",
                  lineHeight: 1,
                  display: "inline-block",
                  background:
                    "linear-gradient(160deg, #ffffff 0%, #e9d5ff 35%, #c4b5fd 65%, #a78bfa 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  filter: "drop-shadow(0 0 24px rgba(139,92,246,0.5))",
                  perspective: 800,
                }}
              >
                <WavingLetter letter={letter} index={i} startDelay={0.3 + i * 0.09 + 0.85} />
              </motion.span>
            ))}
          </div>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(1rem, 2.8vw, 1.35rem)",
              fontWeight: 300,
              fontStyle: "italic",
              color: "rgba(196,181,253,0.75)",
              position: "relative",
              zIndex: 1,
              marginTop: "1.2rem",
              letterSpacing: "0.02em",
            }}
          >
            AI Beauty, Styled Around You
          </motion.p>

          {/* Bottom shimmer line */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ delay: 2.8, duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "1px",
              background: "linear-gradient(90deg, transparent, rgba(139,92,246,0.6), transparent)",
              zIndex: 1,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Individual letter with continuous wave oscillation after entry
function WavingLetter({ letter, index, startDelay }: { letter: string; index: number; startDelay: number }) {
  return (
    <motion.span
      animate={{
        y: [0, -10, 0, -5, 0],
        textShadow: [
          "0 0 20px rgba(139,92,246,0.3)",
          "0 0 40px rgba(139,92,246,0.7)",
          "0 0 20px rgba(139,92,246,0.3)",
        ],
      }}
      transition={{
        delay: startDelay,
        duration: 2.4,
        repeat: Infinity,
        repeatDelay: index * 0.08,
        ease: "easeInOut",
      }}
      style={{ display: "inline-block" }}
    >
      {letter}
    </motion.span>
  );
}
