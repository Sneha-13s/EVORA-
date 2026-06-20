import { motion } from "motion/react";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = ["Home", "Services", "AI Planner", "Salons", "Login", "Sign Up"];

interface NavbarProps {
  visible: boolean;
  onLoginClick: () => void;
  onSignupClick: () => void;
}

export function Navbar({ visible, onLoginClick, onSignupClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: "rgba(6, 4, 15, 0.6)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(139, 92, 246, 0.15)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <span
          className="evora-logo-font"
          style={{
            fontSize: "2rem",
            fontWeight: 400,
            letterSpacing: "0.04em",
            background: "linear-gradient(135deg, #f0eeff 30%, #c4b5fd 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Evora
        </span>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link}>
              <a
                href="#"
                onClick={(e) => {
                  if (link === "Login") {
                    e.preventDefault();
                    onLoginClick();
                  }
                  if (link === "Sign Up") {
                    e.preventDefault();
                    onSignupClick();
                  }
                }}
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "0.82rem",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                  color: link === "Login" ? "#c4b5fd" : "rgba(240, 238, 255, 0.75)",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => ((e.target as HTMLAnchorElement).style.color = "#e9d5ff")}
                onMouseLeave={(e) =>
                ((e.target as HTMLAnchorElement).style.color =
                  link === "Login" || link === "Sign Up" ? "#c4b5fd" : "rgba(240, 238, 255, 0.75)")
                }
              >
                {link}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-purple-300"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          style={{
            background: "rgba(6, 4, 15, 0.95)",
            borderTop: "1px solid rgba(139, 92, 246, 0.12)",
          }}
          className="md:hidden px-6 py-4 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "0.85rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: link === "Sign Up" ? "#c4b5fd" : "rgba(240, 238, 255, 0.8)",
                textDecoration: "none",
              }}
              onClick={(e) => {
                if (link === "Login") {
                  e.preventDefault();
                  onLoginClick();
                }
                if (link === "Sign Up") {
                  e.preventDefault();
                  onSignupClick();
                }
                setMobileOpen(false);
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </motion.nav>
  );
}
