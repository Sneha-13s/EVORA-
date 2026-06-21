import { useState } from "react";
import {
  ArrowRight,
  ArrowLeft,
  UserRound,
  Venus,
  Mars,
  Circle,
  Store,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { WaterBackground } from "../components/WaterBackground";

type UserRole = "customer" | "owner";

export default function Identity({
  onContinue,
}: {
  onContinue: () => void;
}) {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [identity, setIdentity] = useState("");

  const identityOptions = [
    {
      label: "Female",
      icon: <Venus size={18} />,
      desc: "Beauty, skincare and salon suggestions",
    },
    {
      label: "Male",
      icon: <Mars size={18} />,
      desc: "Grooming, hairstyle and beard suggestions",
    },
    {
      label: "Prefer not to say",
      icon: <Circle size={16} />,
      desc: "Neutral beauty and grooming experience",
    },
  ];

  function handleCustomerSelect() {
    localStorage.setItem("evoraUserRole", "customer");
    setSelectedRole("customer");
  }

  function handleOwnerSelect() {
    localStorage.setItem("evoraUserRole", "owner");
    localStorage.setItem("evoraIdentity", "Prefer not to say");
    onContinue();
  }

  function handleContinue() {
    if (!identity) {
      alert("Please select one option");
      return;
    }

    localStorage.setItem("evoraUserRole", "customer");
    localStorage.setItem("evoraIdentity", identity);
    onContinue();
  }

  return (
    <div
      className="min-h-screen relative overflow-hidden text-white flex items-center justify-center px-4 py-8"
      style={{
        background:
          "linear-gradient(180deg, #05030b 0%, #090514 45%, #120721 100%)",
      }}
    >
      <div className="absolute inset-0 opacity-20">
        <WaterBackground />
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(139,92,246,0.18), transparent 32%), rgba(4,2,10,0.78)",
        }}
      />

      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.025) 1px, transparent 1px)",
          backgroundSize: "58px 58px",
        }}
      />

      <motion.h1
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 0.055, scale: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 evora-logo-font select-none pointer-events-none text-center"
        style={{
          fontSize: "clamp(5rem, 16vw, 12rem)",
          color: "#c4b5fd",
          top: "16%",
          lineHeight: 1,
          whiteSpace: "nowrap",
        }}
      >
        Evora
      </motion.h1>

      <div className="absolute top-5 left-6 z-20">
        <h2 className="evora-logo-font text-3xl sm:text-4xl bg-gradient-to-r from-[#f0eeff] to-[#c4b5fd] bg-clip-text text-transparent">
          Evora
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[560px] text-center"
      >
        {!selectedRole ? (
          <>
            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.7rem, 4.5vw, 2.6rem)",
                fontWeight: 400,
                color: "#f0eeff",
                lineHeight: 1.15,
              }}
            >
              How will you use Evora?
            </h1>

            <p className="mt-3 text-purple-200/55 text-xs sm:text-sm leading-6 max-w-md mx-auto">
              Choose your role so Evora can open the right dashboard for you.
            </p>

            <div
              className="mt-6 mx-auto rounded-[24px] p-4 sm:p-5 text-left"
              style={{
                background: "rgba(24,14,45,0.72)",
                border: "1px solid rgba(139,92,246,0.22)",
                boxShadow:
                  "0 0 45px rgba(109,40,217,0.2), inset 0 1px 0 rgba(255,255,255,0.04)",
                backdropFilter: "blur(18px)",
              }}
            >
              <div className="space-y-3">
                <button
                  onClick={handleCustomerSelect}
                  className="w-full rounded-[18px] px-4 py-4 flex items-center justify-between gap-3 transition hover:scale-[1.01]"
                  style={{
                    background: "rgba(255,255,255,0.055)",
                    border: "1px solid rgba(167,139,250,0.15)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full flex items-center justify-center bg-purple-400/10 text-purple-200">
                      <Users size={20} />
                    </div>

                    <div>
                      <h3
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          color: "#f0eeff",
                          fontSize: "1.1rem",
                          lineHeight: 1.2,
                        }}
                      >
                        I am a Customer
                      </h3>

                      <p className="mt-1 text-purple-200/50 text-xs">
                        Discover salons, use AI planner, and book appointments.
                      </p>
                    </div>
                  </div>

                  <ArrowRight size={18} className="text-purple-200/45" />
                </button>

                <button
                  onClick={handleOwnerSelect}
                  className="w-full rounded-[18px] px-4 py-4 flex items-center justify-between gap-3 transition hover:scale-[1.01]"
                  style={{
                    background: "rgba(255,255,255,0.055)",
                    border: "1px solid rgba(167,139,250,0.15)",
                  }}
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full flex items-center justify-center bg-purple-400/10 text-purple-200">
                      <Store size={20} />
                    </div>

                    <div>
                      <h3
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          color: "#f0eeff",
                          fontSize: "1.1rem",
                          lineHeight: 1.2,
                        }}
                      >
                        I am a Salon Owner
                      </h3>

                      <p className="mt-1 text-purple-200/50 text-xs">
                        Manage services, bookings, offers, and salon profile.
                      </p>
                    </div>
                  </div>

                  <ArrowRight size={18} className="text-purple-200/45" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <button
              onClick={() => {
                setSelectedRole(null);
                setIdentity("");
                localStorage.removeItem("evoraUserRole");
              }}
              className="mb-5 mx-auto flex items-center gap-2 text-purple-200/70 text-sm hover:text-purple-100"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <h1
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.7rem, 4.5vw, 2.6rem)",
                fontWeight: 400,
                color: "#f0eeff",
                lineHeight: 1.15,
              }}
            >
              How do you identify yourself?
            </h1>

            <p className="mt-3 text-purple-200/55 text-xs sm:text-sm leading-6 max-w-md mx-auto">
              This helps Evora personalize beauty, grooming, salon and AI
              recommendations for you.
            </p>

            <div
              className="mt-5 mx-auto rounded-[24px] p-4 sm:p-5 text-left"
              style={{
                background: "rgba(24,14,45,0.72)",
                border: "1px solid rgba(139,92,246,0.22)",
                boxShadow:
                  "0 0 45px rgba(109,40,217,0.2), inset 0 1px 0 rgba(255,255,255,0.04)",
                backdropFilter: "blur(18px)",
              }}
            >
              <div className="space-y-3">
                {identityOptions.map((option) => (
                  <button
                    key={option.label}
                    onClick={() => setIdentity(option.label)}
                    className="w-full rounded-[18px] px-4 py-3 flex items-center justify-between gap-3 transition hover:scale-[1.01]"
                    style={{
                      background:
                        identity === option.label
                          ? "linear-gradient(135deg, rgba(124,58,237,0.42), rgba(147,51,234,0.22))"
                          : "rgba(255,255,255,0.055)",
                      border:
                        identity === option.label
                          ? "1px solid rgba(196,181,253,0.5)"
                          : "1px solid rgba(167,139,250,0.15)",
                      boxShadow:
                        identity === option.label
                          ? "0 0 24px rgba(124,58,237,0.25)"
                          : "none",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="h-9 w-9 rounded-full flex items-center justify-center"
                        style={{
                          background:
                            identity === option.label
                              ? "rgba(196,181,253,0.18)"
                              : "rgba(255,255,255,0.06)",
                          color: "#c4b5fd",
                        }}
                      >
                        {option.icon}
                      </div>

                      <div>
                        <h3
                          style={{
                            fontFamily: "'Playfair Display', serif",
                            color: "#f0eeff",
                            fontSize: "1.05rem",
                            lineHeight: 1.2,
                          }}
                        >
                          {option.label}
                        </h3>

                        <p className="mt-1 text-purple-200/50 text-xs">
                          {option.desc}
                        </p>
                      </div>
                    </div>

                    <UserRound
                      size={17}
                      className={
                        identity === option.label
                          ? "text-purple-100"
                          : "text-purple-200/25"
                      }
                    />
                  </button>
                ))}
              </div>

              <button
                onClick={handleContinue}
                className="mt-4 w-full rounded-[18px] py-3 font-medium text-white flex items-center justify-center gap-2 text-sm transition hover:scale-[1.01]"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #a000e8)",
                  boxShadow: "0 12px 32px rgba(124,58,237,0.34)",
                }}
              >
                Continue
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        )}
      </motion.div>
    </div>
  );
}