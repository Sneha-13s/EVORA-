import { useState, type ElementType } from "react";
import AIPlanner from "./AIPlanner";
import { Services } from "./Services";
import Booking from "./Booking";
import Offers from "./Offers";
import Profile from "./Profile";
import OwnerWorkspace from "./OwnerWorkspace";
import type { BookingDraft } from "../types/booking";
import {
  Bot,
  Calendar,
  Gift,
  Heart,
  Home,
  MapPin,
  Percent,
  Scissors,
  User,
  BarChart2,
  Sparkles,
  Bell,
  LogOut,
} from "lucide-react";

type DashboardTarget =
  | "Home"
  | "Services"
  | "Book"
  | "Offers"
  | "Profile"
  | "Planner";

type DashboardProps = {
  onLogout: () => void;
  initialNav?: DashboardTarget;
};

export default function Dashboard({
  onLogout,
  initialNav = "Home",
}: DashboardProps) {
  const user = JSON.parse(localStorage.getItem("evoraUser") || "{}");
  const identity = localStorage.getItem("evoraIdentity") || "Prefer not to say";
  const userRole = localStorage.getItem("evoraUserRole") || "customer";

  const userName = user?.name || "User";

  const isOwner = userRole === "owner";
  const isFemale = identity === "Female";
  const isMale = identity === "Male";

  const modeTitle = isOwner
    ? "Salon Owner Dashboard"
    : isFemale
      ? "Women's Dashboard"
      : isMale
        ? "Men's Dashboard"
        : "Evora Dashboard";

  const modeBadge = isOwner
    ? "Owner Mode"
    : isFemale
      ? "Beauty Mode"
      : isMale
        ? "Grooming Mode"
        : "Neutral Mode";

  const plannerLabel = isMale ? "AI Grooming Planner" : "AI Beauty Planner";
  const savedLabel = isMale ? "Saved Styles" : "Saved Looks";

  const startNav = isOwner
    ? "Home"
    : initialNav === "Planner"
      ? plannerLabel
      : initialNav;

  const [activeNav, setActiveNav] = useState<string>(startNav);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft | null>(null);

  const handleExploreSalons = () => {
    setBookingDraft(null);
    setActiveNav("Services");
  };

  const aiPickImages = isMale
    ? [
        "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=80",
      ]
    : [
        "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=80",
      ];

  const ownerPickImages = [
    "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=80",
  ];

  const customerQuickActions = [
    {
      icon: Bot,
      label: plannerLabel,
      target: plannerLabel,
      color: "from-violet-500 to-fuchsia-600",
    },
    {
      icon: MapPin,
      label: "Nearby Salons",
      target: "Services",
      color: "from-purple-500 to-violet-600",
    },
    {
      icon: BarChart2,
      label: "Compare Salons",
      target: "Services",
      color: "from-blue-500 to-violet-500",
    },
    {
      icon: Calendar,
      label: "Book Appointment",
      target: "Book",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Heart,
      label: savedLabel,
      target: "Saved",
      color: "from-rose-500 to-fuchsia-500",
    },
    {
      icon: Percent,
      label: "Offers Near You",
      target: "Offers",
      color: "from-amber-500 to-orange-500",
    },
  ];

  const ownerQuickActions = [
    {
      icon: Scissors,
      label: "Manage Services",
      target: "Services",
      color: "from-violet-500 to-fuchsia-600",
    },
    {
      icon: Calendar,
      label: "Booking Requests",
      target: "Book",
      color: "from-emerald-500 to-teal-500",
    },
    {
      icon: Gift,
      label: "Create Offers",
      target: "Offers",
      color: "from-amber-500 to-orange-500",
    },
    {
      icon: User,
      label: "Salon Profile",
      target: "Profile",
      color: "from-purple-500 to-violet-600",
    },
    {
      icon: BarChart2,
      label: "Salon Analytics",
      target: "Analytics",
      color: "from-blue-500 to-violet-500",
    },
    {
      icon: Sparkles,
      label: "Customer Requests",
      target: "Requests",
      color: "from-rose-500 to-fuchsia-500",
    },
  ];

  const quickActions = isOwner ? ownerQuickActions : customerQuickActions;

  const customerPicks = isMale
    ? [
        {
          title: "Textured Haircut",
          desc: "Sharp, clean style based on your grooming profile.",
          price: "₹399",
          tag: "Popular",
        },
        {
          title: "Beard Styling",
          desc: "Balanced beard shaping with face structure matching.",
          price: "₹249",
          tag: "Recommended",
        },
      ]
    : [
        {
          title: "Signature Haircut & Style",
          desc: "Precision cut tailored to your features and personal aesthetic.",
          price: "₹899",
          tag: "Popular",
        },
        {
          title: "Relaxation Head Ritual",
          desc: "Scalp care and head massage for total unwinding.",
          price: "₹799",
          tag: "Seasonal",
        },
      ];

  const ownerPicks = [
    {
      title: "Today’s Booking Requests",
      desc: "Track pending customer appointment requests and manage confirmed slots.",
      price: "12",
      tag: "Bookings",
    },
    {
      title: "Service Performance",
      desc: "Monitor popular services, offer performance, and customer interest.",
      price: "86%",
      tag: "Insights",
    },
  ];

  const aiPicks = isOwner ? ownerPicks : customerPicks;
  const currentPickImages = isOwner ? ownerPickImages : aiPickImages;

  const topLinks = isOwner
    ? [
        { label: "Home", target: "Home" },
        { label: "Services", target: "Services" },
        { label: "Bookings", target: "Book" },
        { label: "Offers", target: "Offers" },
      ]
    : [
        { label: "Home", target: "Home" },
        { label: "Services", target: "Services" },
        { label: "AI Planner", target: plannerLabel },
        { label: "Salons", target: "Services" },
      ];

  const userRoleText = isOwner ? "Salon Owner" : identity;

  return (
    <div
      className="min-h-screen text-white"
      style={{
        background:
          "linear-gradient(180deg, #05030b 0%, #080812 45%, #10071f 100%)",
      }}
    >
      <div className="flex min-h-screen">
        <aside
          className="hidden lg:flex w-[260px] shrink-0 flex-col justify-between border-r border-purple-500/15 px-5 py-6"
          style={{
            background: "rgba(8, 6, 18, 0.92)",
            backdropFilter: "blur(18px)",
          }}
        >
          <div>
            <div className="mb-10">
              <h1 className="evora-logo-font text-5xl leading-none bg-gradient-to-r from-[#f0eeff] to-[#c4b5fd] bg-clip-text text-transparent">
                Evora
              </h1>

              <p className="mt-2 text-[10px] uppercase tracking-[0.28em] text-purple-300/55">
                Beauty Marketplace
              </p>
            </div>

            <nav className="space-y-3">
              <SidebarItem
                icon={Home}
                label="Home"
                active={activeNav === "Home"}
                onClick={() => setActiveNav("Home")}
              />

              {!isOwner && (
                <SidebarItem
                  icon={Bot}
                  label={plannerLabel}
                  active={activeNav === plannerLabel}
                  onClick={() => setActiveNav(plannerLabel)}
                />
              )}

              <SidebarItem
                icon={Scissors}
                label={isOwner ? "Manage Services" : "Services"}
                active={activeNav === "Services"}
                onClick={() => setActiveNav("Services")}
              />

              <SidebarItem
                icon={Calendar}
                label={isOwner ? "Bookings" : "Book"}
                active={activeNav === "Book"}
                onClick={() => setActiveNav("Book")}
              />

              <SidebarItem
                icon={Gift}
                label="Offers"
                active={activeNav === "Offers"}
                onClick={() => setActiveNav("Offers")}
              />

              <SidebarItem
                icon={User}
                label={isOwner ? "Salon Profile" : "Profile"}
                active={activeNav === "Profile"}
                onClick={() => setActiveNav("Profile")}
              />
            </nav>
          </div>

          <div
            className="rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.045)",
              border: "1px solid rgba(167,139,250,0.15)",
            }}
          >
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-purple-600/30 border border-purple-400/30 flex items-center justify-center">
                {userName.charAt(0).toUpperCase()}
              </div>

              <div>
                <p className="text-sm font-medium text-white">{userName}</p>
                <p className="text-xs text-purple-200/45">{userRoleText}</p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="mt-4 w-full rounded-xl py-2 text-xs uppercase tracking-[0.15em] text-purple-200/70 border border-purple-400/20 hover:bg-purple-500/10 transition"
            >
              Logout
            </button>
          </div>
        </aside>

        <main className="w-full min-w-0 flex-1 px-4 sm:px-6 lg:px-8 py-5 pb-24 lg:pb-8">
          <header className="flex items-center justify-between mb-6">
            <div className="lg:hidden">
              <h1 className="evora-logo-font text-4xl bg-gradient-to-r from-[#f0eeff] to-[#c4b5fd] bg-clip-text text-transparent">
                Evora
              </h1>
            </div>

            <div className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.22em] text-purple-200/45">
              {topLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => setActiveNav(link.target)}
                  className={`transition hover:text-purple-100 ${
                    activeNav === link.target
                      ? "text-purple-100"
                      : "text-purple-200/45"
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <button className="h-10 w-10 rounded-full border border-purple-400/20 bg-white/[0.04] flex items-center justify-center">
                <Bell size={17} className="text-purple-200/70" />
              </button>

              <button
                onClick={() => setActiveNav("Profile")}
                className="h-10 w-10 rounded-full border border-purple-400/30 bg-purple-600/25 flex items-center justify-center"
              >
                <User size={17} className="text-purple-100" />
              </button>

              <button
                onClick={onLogout}
                className="lg:hidden h-10 w-10 rounded-full border border-purple-400/20 bg-white/[0.04] flex items-center justify-center"
              >
                <LogOut size={17} className="text-purple-200/70" />
              </button>
            </div>
          </header>

          {activeNav === "Home" && (
            <>
              <section
                className="relative overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-9 mb-7"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(91,33,182,0.36), rgba(139,92,246,0.13), rgba(217,70,239,0.07))",
                  border: "1px solid rgba(139,92,246,0.22)",
                  boxShadow: "0 0 55px rgba(109,40,217,0.14)",
                }}
              >
                <div className="absolute -top-20 -right-20 w-72 h-72 bg-purple-600/15 rounded-full blur-3xl" />
                <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-fuchsia-600/10 rounded-full blur-3xl" />

                <div className="relative z-10">
                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-purple-200 border border-purple-400/25 bg-purple-500/10 px-3 py-1 rounded-full">
                      {modeTitle}
                    </span>

                    <span className="text-[10px] uppercase tracking-[0.22em] text-purple-200 border border-purple-400/25 bg-purple-500/10 px-3 py-1 rounded-full">
                      {modeBadge}
                    </span>
                  </div>

                  <p className="text-purple-200/55 text-sm mb-2">
                    Good afternoon,
                  </p>

                  <h2
                    className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Welcome, {userName} ✦
                  </h2>

                  <p className="mt-4 max-w-xl text-sm sm:text-base text-purple-200/60 leading-7">
                    {isOwner
                      ? "Manage your salon profile, services, offers, bookings, and customer requests from one place."
                      : "Discover salons, plan your look, compare services, and get smart beauty and grooming guidance — all in one place."}
                  </p>

                  <div className="flex flex-wrap gap-3 mt-6">
                    {isOwner ? (
                      <>
                        <button
                          onClick={() => setActiveNav("Services")}
                          className="rounded-full px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-medium shadow-[0_0_28px_rgba(124,58,237,0.38)]"
                        >
                          Manage Services
                        </button>

                        <button
                          onClick={() => setActiveNav("Book")}
                          className="rounded-full px-5 py-3 border border-purple-300/25 text-sm font-medium text-purple-100 hover:bg-purple-500/10 transition"
                        >
                          View Bookings
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => setActiveNav(plannerLabel)}
                          className="rounded-full px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-medium shadow-[0_0_28px_rgba(124,58,237,0.38)]"
                        >
                          {plannerLabel}
                        </button>

                        <button
                          onClick={() => setActiveNav("Services")}
                          className="rounded-full px-5 py-3 border border-purple-300/25 text-sm font-medium text-purple-100 hover:bg-purple-500/10 transition"
                        >
                          Explore Salons
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </section>

              <section className="mb-8">
                <div className="flex items-center gap-2 mb-5">
                  <Sparkles size={20} className="text-purple-400" />

                  <h3 className="text-xl font-semibold text-white">
                    Quick Actions
                  </h3>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
                  {quickActions.map((action) => {
                    const Icon = action.icon;

                    return (
                      <button
                        key={action.label}
                        onClick={() => setActiveNav(action.target)}
                        className="rounded-2xl p-4 min-h-[112px] flex flex-col items-center justify-center gap-3 transition hover:scale-[1.02]"
                        style={{
                          background: "rgba(255,255,255,0.045)",
                          border: "1px solid rgba(167,139,250,0.12)",
                        }}
                      >
                        <div
                          className={`h-11 w-11 rounded-2xl bg-gradient-to-br ${action.color} flex items-center justify-center shadow-[0_0_22px_rgba(124,58,237,0.26)]`}
                        >
                          <Icon size={20} className="text-white" />
                        </div>

                        <span className="text-xs sm:text-sm text-purple-100/65 text-center leading-tight">
                          {action.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {isOwner ? "Salon Insights" : "AI Picks for You"}
                    </h3>

                    <p className="text-sm text-purple-200/45 mt-1">
                      {isOwner
                        ? "Overview of your salon performance and booking activity"
                        : "Based on your profile and selected mode"}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveNav("Services")}
                    className="text-sm text-purple-300 hidden sm:block hover:text-white transition"
                  >
                    More →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {aiPicks.map((pick, index) => (
                    <div
                      key={pick.title}
                      className="group overflow-hidden rounded-3xl transition hover:scale-[1.01]"
                      style={{
                        background: "rgba(255,255,255,0.045)",
                        border: "1px solid rgba(167,139,250,0.14)",
                        boxShadow: "0 20px 55px rgba(0,0,0,0.26)",
                      }}
                    >
                      <div className="relative h-48 sm:h-56 overflow-hidden">
                        <img
                          src={currentPickImages[index % currentPickImages.length]}
                          alt={pick.title}
                          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                        />

                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(8,3,18,0.05) 0%, rgba(8,3,18,0.35) 45%, rgba(8,3,18,0.95) 100%)",
                          }}
                        />

                        <div className="absolute top-5 left-5">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-purple-100 border border-purple-300/25 bg-purple-500/20 px-3 py-1.5 rounded-full">
                            {pick.tag}
                          </span>
                        </div>

                        <button className="absolute top-5 right-5 h-10 w-10 rounded-full bg-black/30 border border-white/10 flex items-center justify-center text-purple-100 hover:bg-purple-500/25 transition">
                          <Heart size={18} />
                        </button>
                      </div>

                      <div className="p-5 sm:p-6">
                        <h4
                          className="text-xl sm:text-2xl text-white"
                          style={{ fontFamily: "'Playfair Display', serif" }}
                        >
                          {pick.title}
                        </h4>

                        <p className="mt-3 text-sm text-purple-200/55 leading-6">
                          {pick.desc}
                        </p>

                        <div className="mt-5 flex items-center justify-between">
                          <span className="text-xs text-purple-200/45">
                            {isOwner ? "Live overview" : "60 min · 4.8 ★"}
                          </span>

                          <span className="text-purple-300 font-semibold text-lg">
                            {pick.price}
                          </span>
                        </div>

                        <button
                          onClick={() => setActiveNav("Services")}
                          className="mt-5 w-full rounded-2xl py-3 bg-purple-600/20 border border-purple-300/20 text-purple-100 text-sm font-medium hover:bg-purple-600/35 transition"
                        >
                          {isOwner ? "Open Services" : "View Service"}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {!isOwner && activeNav === plannerLabel && (
            <AIPlanner
              onStartBooking={(draft) => {
                setBookingDraft(draft);
                setActiveNav("Book");
              }}
            />
          )}

          {!isOwner && activeNav === "Services" && (
            <Services
              onOpenAIPlanner={() => setActiveNav(plannerLabel)}
              onStartBooking={(draft) => {
                setBookingDraft(draft);
                setActiveNav("Book");
              }}
            />
          )}

          {!isOwner && activeNav === "Book" && (
            <Booking
              bookingDraft={bookingDraft}
              onExploreSalons={handleExploreSalons}
            />
          )}

          {!isOwner && activeNav === "Offers" && (
            <Offers
              onStartBooking={(draft) => {
                setBookingDraft(draft);
                setActiveNav("Book");
              }}
            />
          )}

          {!isOwner && activeNav === "Profile" && <Profile />}

          {isOwner && activeNav !== "Home" && (
            <OwnerWorkspace activeNav={activeNav} />
          )}

          {!isOwner &&
            activeNav !== "Home" &&
            activeNav !== plannerLabel &&
            activeNav !== "Services" &&
            activeNav !== "Book" &&
            activeNav !== "Offers" &&
            activeNav !== "Profile" && (
              <ComingSoon
                title={activeNav}
                onBackHome={() => setActiveNav("Home")}
              />
            )}
        </main>
      </div>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-purple-500/15 bg-[#080812]/95 backdrop-blur-xl">
        <div className="grid grid-cols-5 py-2">
          <BottomItem
            icon={Home}
            label="Home"
            active={activeNav === "Home"}
            onClick={() => setActiveNav("Home")}
          />

          <BottomItem
            icon={MapPin}
            label={isOwner ? "Services" : "Salons"}
            active={activeNav === "Services"}
            onClick={() => setActiveNav("Services")}
          />

          <BottomItem
            icon={Gift}
            label="Offers"
            active={activeNav === "Offers"}
            onClick={() => setActiveNav("Offers")}
          />

          {isOwner ? (
            <BottomItem
              icon={Calendar}
              label="Bookings"
              active={activeNav === "Book"}
              onClick={() => setActiveNav("Book")}
            />
          ) : (
            <BottomItem
              icon={Bot}
              label="AI"
              active={activeNav === plannerLabel}
              onClick={() => setActiveNav(plannerLabel)}
            />
          )}

          <BottomItem
            icon={User}
            label="Profile"
            active={activeNav === "Profile"}
            onClick={() => setActiveNav("Profile")}
          />
        </div>
      </nav>
    </div>
  );
}

function SidebarItem({
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  icon: ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition"
      style={{
        background: active ? "rgba(124,58,237,0.28)" : "transparent",
        color: active ? "#f0eeff" : "rgba(216,180,254,0.58)",
        border: active
          ? "1px solid rgba(196,181,253,0.22)"
          : "1px solid transparent",
      }}
    >
      <Icon size={18} />
      {label}
    </button>
  );
}

function BottomItem({
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  icon: ElementType;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 text-[11px]"
    >
      <Icon
        size={20}
        className={active ? "text-purple-300" : "text-purple-200/35"}
      />

      <span className={active ? "text-purple-300" : "text-purple-200/35"}>
        {label}
      </span>
    </button>
  );
}

function ComingSoon({
  title,
  onBackHome,
}: {
  title: string;
  onBackHome: () => void;
}) {
  return (
    <section
      className="rounded-[28px] p-8 sm:p-10 text-center"
      style={{
        background: "rgba(255,255,255,0.045)",
        border: "1px solid rgba(167,139,250,0.14)",
      }}
    >
      <div className="mx-auto mb-5 h-14 w-14 rounded-2xl bg-purple-600/20 border border-purple-400/20 flex items-center justify-center">
        <Sparkles size={24} className="text-purple-300" />
      </div>

      <h2
        className="text-2xl sm:text-3xl text-white mb-3"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}
      </h2>

      <p className="text-sm text-purple-200/50 max-w-md mx-auto leading-7">
        This section is ready for the next feature. You can connect salon data,
        booking, offers, and profile content here.
      </p>

      <button
        onClick={onBackHome}
        className="mt-6 rounded-full px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-medium"
      >
        Back to Home
      </button>
    </section>
  );
}