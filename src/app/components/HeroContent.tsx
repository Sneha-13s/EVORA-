import { motion } from "motion/react";

interface HeroContentProps {
  visible: boolean;
}

export function HeroContent({ visible }: HeroContentProps) {
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 32 },
    show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate={visible ? "show" : "hidden"}
      className="relative z-10 flex flex-col items-center text-center px-4 sm:px-6 max-w-3xl mx-auto w-full"
    >
      {/* Eyebrow label */}
      <motion.div variants={item}>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.7rem",
            fontWeight: 500,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#a78bfa",
            padding: "0.4rem 1.1rem",
            border: "1px solid rgba(167, 139, 250, 0.3)",
            borderRadius: "999px",
            background: "rgba(139, 92, 246, 0.08)",
            display: "inline-block",
          }}
        >
          AI-Powered Beauty Platform
        </span>
      </motion.div>

      {/* Brand name */}
      <motion.div variants={item} className="mt-6">
        <h1
          style={{
            fontFamily: "'Pinyon Script', cursive",
            fontSize: "clamp(5rem, 16vw, 11rem)",
            fontWeight: 400,
            lineHeight: 1,
            letterSpacing: "0.04em",
            background:
              "linear-gradient(160deg, #ffffff 0%, #e9d5ff 40%, #c4b5fd 70%, #a78bfa 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Evora
        </h1>
      </motion.div>

      {/* Headline */}
      <motion.div variants={item} className="mt-4">
        <h2
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.1rem, 3.5vw, 1.65rem)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.4,
            color: "rgba(240, 238, 255, 0.85)",
            letterSpacing: "0.01em",
          }}
        >
          AI Beauty, Styled Around You
        </h2>
      </motion.div>

      {/* Divider line */}
      <motion.div
        variants={item}
        className="mt-6"
        style={{
          width: "40px",
          height: "1px",
          background: "linear-gradient(90deg, transparent, #8b5cf6, transparent)",
        }}
      />

      {/* Subtext */}
      <motion.div variants={item} className="mt-6 max-w-xl">
        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "clamp(0.9rem, 2.2vw, 1.05rem)",
            fontWeight: 300,
            lineHeight: 1.75,
            color: "rgba(196, 181, 253, 0.75)",
            letterSpacing: "0.02em",
          }}
        >
          Discover salons, plan your look, and get personalized beauty
          recommendations with AI.
        </p>
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        variants={item}
        className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center"
      >
        {/* Primary */}
        <button
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.82rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "0.85rem 2.2rem",
            borderRadius: "999px",
            background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
            color: "#ffffff",
            border: "1px solid rgba(167, 139, 250, 0.4)",
            cursor: "pointer",
            boxShadow: "0 0 30px rgba(109, 40, 217, 0.35), inset 0 1px 0 rgba(255,255,255,0.1)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(-2px)";
            el.style.boxShadow = "0 0 45px rgba(109, 40, 217, 0.55), inset 0 1px 0 rgba(255,255,255,0.12)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(0)";
            el.style.boxShadow = "0 0 30px rgba(109, 40, 217, 0.35), inset 0 1px 0 rgba(255,255,255,0.1)";
          }}
        >
          Try AI Planner
        </button>

        {/* Secondary */}
        <button
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.82rem",
            fontWeight: 500,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "0.85rem 2.2rem",
            borderRadius: "999px",
            background: "rgba(139, 92, 246, 0.06)",
            color: "rgba(196, 181, 253, 0.9)",
            border: "1px solid rgba(139, 92, 246, 0.3)",
            cursor: "pointer",
            backdropFilter: "blur(8px)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(-2px)";
            el.style.background = "rgba(139, 92, 246, 0.14)";
            el.style.borderColor = "rgba(167, 139, 250, 0.5)";
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget;
            el.style.transform = "translateY(0)";
            el.style.background = "rgba(139, 92, 246, 0.06)";
            el.style.borderColor = "rgba(139, 92, 246, 0.3)";
          }}
        >
          Book Appointment
        </button>
      </motion.div>

      {/* Scroll hint */}
      <motion.div
        variants={item}
        className="mt-16 flex flex-col items-center gap-2"
        style={{ color: "rgba(167, 139, 250, 0.45)" }}
      >
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "32px",
            background: "linear-gradient(to bottom, rgba(167, 139, 250, 0.5), transparent)",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
