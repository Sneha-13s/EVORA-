export function GlowBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0" style={{ background: "#06040f" }} />

      {/* Orb 1 — large violet, top-left drift */}
      <div
        style={{
          position: "absolute",
          width: "70vw",
          height: "70vw",
          top: "-20%",
          left: "-15%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(109,40,217,0.22) 0%, rgba(79,32,170,0.10) 40%, transparent 70%)",
          filter: "blur(60px)",
          animation: "orb1 18s ease-in-out infinite",
        }}
      />

      {/* Orb 2 — indigo, bottom-right */}
      <div
        style={{
          position: "absolute",
          width: "60vw",
          height: "60vw",
          bottom: "-15%",
          right: "-10%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(67,56,202,0.20) 0%, rgba(49,46,129,0.10) 40%, transparent 70%)",
          filter: "blur(70px)",
          animation: "orb2 22s ease-in-out infinite",
        }}
      />

      {/* Orb 3 — lavender, center */}
      <div
        style={{
          position: "absolute",
          width: "45vw",
          height: "45vw",
          top: "25%",
          left: "30%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.13) 0%, rgba(167,139,250,0.05) 50%, transparent 70%)",
          filter: "blur(80px)",
          animation: "orb3 26s ease-in-out infinite",
        }}
      />

      {/* Orb 4 — small bright accent, top-right */}
      <div
        style={{
          position: "absolute",
          width: "28vw",
          height: "28vw",
          top: "5%",
          right: "10%",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(167,139,250,0.16) 0%, transparent 65%)",
          filter: "blur(48px)",
          animation: "orb4 14s ease-in-out infinite",
        }}
      />

      {/* Horizontal silk sheen */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, transparent 0%, rgba(109,40,217,0.04) 40%, rgba(67,56,202,0.06) 60%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Grid texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
          pointerEvents: "none",
        }}
      />

      <style>{`
        @keyframes orb1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33%       { transform: translate(6%, 8%) scale(1.06); }
          66%       { transform: translate(-4%, 5%) scale(0.96); }
        }
        @keyframes orb2 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          40%       { transform: translate(-7%, -6%) scale(1.08); }
          70%       { transform: translate(4%, -3%) scale(0.94); }
        }
        @keyframes orb3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          30%       { transform: translate(5%, -7%) scale(1.1); }
          60%       { transform: translate(-6%, 4%) scale(0.92); }
        }
        @keyframes orb4 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.8; }
          50%       { transform: translate(-5%, 6%) scale(1.15); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
