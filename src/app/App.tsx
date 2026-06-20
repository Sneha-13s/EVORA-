import { useState, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { WaterBackground } from "./components/WaterBackground";
import { WaveIntro } from "./components/WaveIntro";
import { HeroContent } from "./components/HeroContent";
import { motion } from "motion/react";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Identity from "./pages/Identity";
import Dashboard from "./pages/Dashboard";
import { Services } from "./pages/Services";

export default function App() {
  const [introVisible, setIntroVisible] = useState(true);
  const [showContent, setShowContent] = useState(false);

  const [page, setPage] = useState<
    "home" | "login" | "signup" | "identity" | "dashboard" | "services"
  >(() => {
    const user = localStorage.getItem("evoraUser");
    const identity = localStorage.getItem("evoraIdentity");

    if (user && identity) return "dashboard";
    if (user && !identity) return "identity";

    return "home";
  });

  const handleIntroDone = useCallback(() => {
    setIntroVisible(false);
    setTimeout(() => setShowContent(true), 300);
  }, []);

  if (page === "login") {
    return <Login onLoginSuccess={() => setPage("dashboard")} />;
  }

  if (page === "signup") {
    return <Signup onGoToLogin={() => setPage("identity")} />;
  }

  if (page === "identity") {
    return <Identity onContinue={() => setPage("dashboard")} />;
  }

  if (page === "dashboard") {
    return (
      <Dashboard
        onLogout={() => {
          localStorage.removeItem("evoraUser");
          localStorage.removeItem("evoraIdentity");
          setPage("home");
        }}
      />
    );
  }

  if (page === "services") {
    return (
      <div className="min-h-screen bg-[#080808]">
        <div className="sticky top-0 z-50 bg-[#080808]/80 backdrop-blur-xl border-b border-violet-500/10">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <button
              onClick={() => setPage("home")}
              className="text-sm text-violet-200/70 hover:text-violet-100 transition-colors"
            >
              ← Back to Home
            </button>

            <button
              onClick={() => setPage("dashboard")}
              className="px-4 py-2 rounded-full bg-violet-600 text-white text-sm font-medium hover:bg-violet-500 transition-colors"
            >
              Open AI Planner
            </button>
          </div>
        </div>

        <Services onOpenAIPlanner={() => setPage("dashboard")} />
      </div>
    );
  }

  return (
    <div
      className="relative w-full min-h-screen overflow-x-hidden"
      style={{ background: "#080808" }}
    >
      <WaveIntro visible={introVisible} onDone={handleIntroDone} />

      <div className="relative">
        <Navbar
          visible={showContent}
          onLoginClick={() => setPage("login")}
          onSignupClick={() => setPage("signup")}
        />

        <section
          className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
          style={{ paddingTop: "64px" }}
        >
          <WaterBackground />

          <ScatteredCardsLayer visible={showContent} />

          <div
            className="absolute inset-0 z-[2]"
            style={{
              backgroundImage: `linear-gradient(rgba(139,92,246,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.025) 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
              pointerEvents: "none",
            }}
          />

          <div
            className="absolute top-0 left-0 right-0 z-[3]"
            style={{
              height: "1px",
              background:
                "linear-gradient(90deg, transparent, rgba(139,92,246,0.5), transparent)",
            }}
          />

          <div className="relative z-[4] w-full">
            <HeroContent visible={showContent} />

            <div className="mt-8 flex justify-center gap-4 flex-wrap px-4">
              <button
                onClick={() => setPage("services")}
                className="px-6 py-3 rounded-full bg-violet-600 text-white text-sm font-semibold hover:bg-violet-500 transition-all"
              >
                Explore Services
              </button>

              <button
                onClick={() => setPage("dashboard")}
                className="px-6 py-3 rounded-full border border-violet-400/30 text-violet-100 text-sm font-semibold hover:bg-violet-500/10 transition-all"
              >
                Try AI Planner
              </button>
            </div>
          </div>
        </section>

        <section
          className="relative z-10 py-16 md:py-24 px-4 sm:px-6 lg:px-8"
          style={{
            background:
              "linear-gradient(180deg, #080808 0%, #0a0718 50%, #0e0b1e 100%)",
            borderTop: "1px solid rgba(139,92,246,0.12)",
          }}
        >
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10 md:mb-16">
              <span
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.7rem",
                  fontWeight: 500,
                  letterSpacing: "0.25em",
                  textTransform: "uppercase",
                  color: "#a78bfa",
                }}
              >
                What We Offer
              </span>

              <h2
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(1.6rem, 5vw, 2.8rem)",
                  fontWeight: 500,
                  color: "#f0eeff",
                  marginTop: "1rem",
                  lineHeight: 1.2,
                }}
              >
                Beauty, Elevated by Intelligence
              </h2>

              <div className="mt-6 flex justify-center gap-3 flex-wrap">
                <button
                  onClick={() => setPage("services")}
                  className="px-5 py-2.5 rounded-full bg-violet-600 text-white text-sm font-medium hover:bg-violet-500 transition-colors"
                >
                  Explore Salons & Services
                </button>

                <button
                  onClick={() => setPage("dashboard")}
                  className="px-5 py-2.5 rounded-full border border-violet-400/30 text-violet-100 text-sm font-medium hover:bg-violet-500/10 transition-colors"
                >
                  Open Dashboard
                </button>
              </div>
            </div>

            <div
              className="grid gap-4 sm:gap-6"
              style={{
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              }}
            >
              {features.map((feat, i) => (
                <FeatureCard
                  key={feat.title}
                  {...feat}
                  index={i}
                  onClick={
                    feat.title === "Salon Discovery"
                      ? () => setPage("services")
                      : feat.title === "AI Beauty Planner"
                        ? () => setPage("dashboard")
                        : undefined
                  }
                />
              ))}
            </div>
          </div>
        </section>

        <footer
          style={{
            background: "#080808",
            borderTop: "1px solid rgba(139,92,246,0.1)",
            padding: "1.5rem",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "0.75rem",
              color: "rgba(167,139,250,0.4)",
              letterSpacing: "0.08em",
            }}
          >
            © 2026 Evora · AI Beauty, Styled Around You
          </span>
        </footer>
      </div>
    </div>
  );
}

function ScatteredCardsLayer({ visible }: { visible: boolean }) {
  const cards = [
    {
      url: "https://images.unsplash.com/photo-1533392151650-269f96231f65?w=300&h=400&fit=crop&auto=format",
      style: { top: "8%", left: "2%", rotate: "-6deg", width: "9vw" },
      delay: 0.1,
    },
    {
      url: "https://images.unsplash.com/photo-1620122830785-a18b43585b44?w=280&h=380&fit=crop&auto=format",
      style: { top: "5%", right: "4%", rotate: "5deg", width: "9vw" },
      delay: 0.2,
    },
    {
      url: "https://images.unsplash.com/photo-1668687478825-60365944b452?w=280&h=380&fit=crop&auto=format",
      style: { top: "42%", left: "3%", rotate: "-4deg", width: "8.5vw" },
      delay: 0.15,
    },
    {
      url: "https://images.unsplash.com/photo-1676439777386-d67cd2b32e7b?w=280&h=380&fit=crop&auto=format",
      style: { top: "38%", right: "2%", rotate: "4deg", width: "9vw" },
      delay: 0.25,
    },
    {
      url: "https://images.unsplash.com/photo-1619630723593-eb73d4f2ca95?w=280&h=380&fit=crop&auto=format",
      style: { bottom: "8%", left: "18%", rotate: "-5deg", width: "8vw" },
      delay: 0.2,
    },
    {
      url: "https://images.unsplash.com/photo-1676439777465-f449d9aa1548?w=280&h=380&fit=crop&auto=format",
      style: { bottom: "6%", right: "16%", rotate: "4deg", width: "8vw" },
      delay: 0.3,
    },
    {
      url: "https://images.unsplash.com/photo-1681943164155-38da51cd98fb?w=280&h=380&fit=crop&auto=format",
      style: { top: "15%", left: "13%", rotate: "7deg", width: "7.5vw" },
      delay: 0.1,
    },
    {
      url: "https://images.unsplash.com/photo-1635380241498-e022e7b4646d?w=280&h=380&fit=crop&auto=format",
      style: { top: "18%", right: "14%", rotate: "-6deg", width: "7.5vw" },
      delay: 0.2,
    },
  ];

  return (
    <div className="absolute inset-0 z-[1] hidden md:block pointer-events-none">
      {cards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            visible ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }
          }
          transition={{
            duration: 1.0,
            delay: card.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{
            position: "absolute",
            ...card.style,
            aspectRatio: "3/4",
            borderRadius: "4px",
            overflow: "hidden",
            boxShadow: "0 8px 32px rgba(0,0,0,0.8)",
          }}
        >
          <img
            src={card.url}
            alt=""
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "grayscale(100%) brightness(0.65) contrast(1.1)",
            }}
          />
        </motion.div>
      ))}

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 50% 55% at 50% 50%, rgba(8,8,8,0.85) 0%, rgba(8,8,8,0.4) 60%, transparent 100%)",
        }}
      />
    </div>
  );
}

const features = [
  {
    icon: "✦",
    title: "AI Beauty Planner",
    desc: "Upload your photo and let our AI craft a personalised look recommendation based on your face shape, skin tone, and style preferences.",
  },
  {
    icon: "◈",
    title: "Salon Discovery",
    desc: "Explore curated salons near you with verified reviews, real-time availability, and AI-matched ratings for your beauty needs.",
  },
  {
    icon: "◎",
    title: "Instant Booking",
    desc: "Book appointments in seconds. Reschedule with one tap. Get smart reminders that adapt to your calendar.",
  },
  {
    icon: "⬡",
    title: "Style Archive",
    desc: "Save looks you love, track your beauty journey, and share collections with your stylist before your next visit.",
  },
  {
    icon: "◐",
    title: "Trend Forecast",
    desc: "Stay ahead of beauty trends with AI-curated reports tailored to your aesthetic and updated weekly.",
  },
  {
    icon: "✧",
    title: "Expert Connect",
    desc: "Consult top beauty professionals via video for advice on skincare, hair colour, and bespoke treatments.",
  },
];

function FeatureCard({
  icon,
  title,
  desc,
  index,
  onClick,
}: {
  icon: string;
  title: string;
  desc: string;
  index: number;
  onClick?: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onClick={onClick}
      style={{
        background: "rgba(14,11,30,0.7)",
        border: "1px solid rgba(139,92,246,0.15)",
        borderRadius: "16px",
        padding: "1.5rem",
        backdropFilter: "blur(16px)",
        transition: "border-color 0.3s, box-shadow 0.3s",
        cursor: onClick ? "pointer" : "default",
      }}
      whileHover={{
        borderColor: "rgba(139,92,246,0.4)",
        boxShadow: "0 0 32px rgba(109,40,217,0.15)",
      }}
    >
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "1.3rem",
          color: "#a78bfa",
          marginBottom: "0.85rem",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: "1.1rem",
          fontWeight: 500,
          color: "#f0eeff",
          marginBottom: "0.5rem",
          lineHeight: 1.3,
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.875rem",
          fontWeight: 300,
          lineHeight: 1.7,
          color: "rgba(167,139,250,0.65)",
        }}
      >
        {desc}
      </p>
    </motion.div>
  );
}