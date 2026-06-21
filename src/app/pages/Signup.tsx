import { useState, type FormEvent } from "react";

type SignupProps = {
  onSignupSuccess: () => void;
  onGoToLogin: () => void;
};

export default function Signup({ onSignupSuccess, onGoToLogin }: SignupProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function goToIdentityAfterSignup(userData: { name: string; email: string }) {
    localStorage.setItem("evoraUser", JSON.stringify(userData));

    localStorage.removeItem("evoraIdentity");
    localStorage.removeItem("evoraUserRole");

    alert("Signup successful");
    onSignupSuccess();
  }

  async function handleSignup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Signup failed");
        return;
      }

      goToIdentityAfterSignup({
        name: data.user?.name || name,
        email: data.user?.email || email,
      });
    } catch (error) {
      goToIdentityAfterSignup({
        name,
        email,
      });
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{
        background:
          "radial-gradient(circle at top, rgba(139,92,246,0.18), transparent 35%), linear-gradient(180deg, #080808 0%, #0a0718 50%, #0e0b1e 100%)",
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139,92,246,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(139,92,246,0.035) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        className="relative z-10 w-full max-w-md rounded-[28px] p-8 md:p-10"
        style={{
          background: "rgba(14,11,30,0.72)",
          border: "1px solid rgba(139,92,246,0.22)",
          boxShadow:
            "0 0 45px rgba(109,40,217,0.18), inset 0 1px 0 rgba(255,255,255,0.04)",
          backdropFilter: "blur(18px)",
        }}
      >
        <h1 className="evora-logo-font text-6xl text-center mb-2 bg-gradient-to-r from-[#f0eeff] to-[#c4b5fd] bg-clip-text text-transparent">
          Evora
        </h1>

        <h2
          className="text-center mt-5"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "2rem",
            color: "#f0eeff",
            fontWeight: 500,
          }}
        >
          Create Account
        </h2>

        <p
          className="text-center mt-3 mb-8"
          style={{
            fontFamily: "'Inter', sans-serif",
            color: "rgba(167,139,250,0.72)",
            fontSize: "0.95rem",
            lineHeight: 1.7,
          }}
        >
          Join Evora and discover personalized beauty recommendations.
        </p>

        <form onSubmit={handleSignup} className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-purple-200/80">
              Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full rounded-xl px-4 py-3 outline-none text-white placeholder:text-purple-200/35"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(139,92,246,0.2)",
              }}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-purple-200/80">
              Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-xl px-4 py-3 outline-none text-white placeholder:text-purple-200/35"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(139,92,246,0.2)",
              }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-purple-200/80">
              Password
            </label>

            <input
              type="password"
              placeholder="Create password"
              className="w-full rounded-xl px-4 py-3 outline-none text-white placeholder:text-purple-200/35"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(139,92,246,0.2)",
              }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl py-3 font-medium tracking-[0.12em] uppercase text-white transition hover:scale-[1.01]"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #9333ea)",
              boxShadow: "0 12px 35px rgba(124,58,237,0.35)",
            }}
          >
            Sign Up
          </button>
        </form>

        <p className="text-center text-sm text-purple-200/60 mt-6">
          Already have an account?{" "}
          <button
            type="button"
            onClick={onGoToLogin}
            className="text-purple-300 underline"
          >
            Login
          </button>
        </p>
      </div>
    </div>
  );
}