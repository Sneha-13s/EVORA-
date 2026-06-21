import { useState, type ElementType } from "react";
import { AIBeautyTwin } from "../components/AIBeautyTwin";
import { AIMatchmakingSearch } from "../components/AIMatchmakingSearch";
import { HyperlocalTrends } from "../components/HyperlocalTrends";
import { LiveQueuePredictor } from "../components/LiveQueuePredictor";
import { BeautyBudgetPlanner } from "../components/BeautyBudgetPlanner";
import { PriceNegotiationAI } from "../components/PriceNegotiationAI";
import { ARMirrorPreview } from "../components/ARMirrorPreview";
import { AIStylistChat } from "../components/AIStylistChat";
import { GreenSalonIndex } from "../components/GreenSalonIndex";
import { OccasionMode } from "../components/OccasionMode";
import type { BookingDraft } from "../types/booking";
import {
  Sparkles,
  CalendarHeart,
  ScanFace,
  Search,
  TrendingUp,
  Clock,
  Wallet,
  Scale,
  Camera,
  MessageCircle,
  Leaf,
  ArrowLeft,
  ChevronRight,
} from "lucide-react";

type PlannerFeature =
  | "home"
  | "occasion"
  | "beauty-twin"
  | "matchmaking"
  | "trends"
  | "queue"
  | "budget"
  | "price"
  | "mirror"
  | "stylist"
  | "green";

type FeatureCard = {
  id: PlannerFeature;
  title: string;
  subtitle: string;
  description: string;
  icon: ElementType;
  badge: string;
};

type AIPlannerProps = {
  onStartBooking?: (draft: BookingDraft) => void;
};

const features: FeatureCard[] = [
  {
    id: "occasion",
    title: "Occasion Mode",
    subtitle: "Wedding, party, interview looks",
    description:
      "Tell Evora your occasion and get AI look suggestions, nearby salons, pricing and booking handoff.",
    icon: CalendarHeart,
    badge: "New",
  },
  {
    id: "beauty-twin",
    title: "AI Beauty Twin",
    subtitle: "Face shape & style analysis",
    description:
      "Upload or scan your face to get hairstyle, grooming, skin and beauty recommendations.",
    icon: ScanFace,
    badge: "AI Scan",
  },
  {
    id: "matchmaking",
    title: "AI Salon Matchmaking",
    subtitle: "Find salons by need and budget",
    description:
      "Search like: bridal makeup under ₹2500 or haircut nearby with short wait time.",
    icon: Search,
    badge: "Smart Search",
  },
  {
    id: "trends",
    title: "Hyperlocal Trends",
    subtitle: "Trending styles in your city",
    description:
      "See what hairstyles, beard styles, makeup looks and colors are trending nearby.",
    icon: TrendingUp,
    badge: "City Trends",
  },
  {
    id: "queue",
    title: "Live Queue Predictor",
    subtitle: "Crowd and wait-time insights",
    description:
      "Check salon crowd level, best visiting time and next available slots.",
    icon: Clock,
    badge: "Live",
  },
  {
    id: "budget",
    title: "Beauty Budget Planner",
    subtitle: "Plan monthly self-care",
    description:
      "Set your beauty budget and get smart service planning across weeks.",
    icon: Wallet,
    badge: "Budget",
  },
  {
    id: "price",
    title: "Price Negotiation AI",
    subtitle: "Know the right price",
    description:
      "Compare service pricing and get a smart suggested price range before booking.",
    icon: Scale,
    badge: "Compare",
  },
  {
    id: "mirror",
    title: "AR Mirror Preview",
    subtitle: "Try looks virtually",
    description:
      "Preview hair colors, hairstyles, makeup and grooming looks before choosing.",
    icon: Camera,
    badge: "Preview",
  },
  {
    id: "stylist",
    title: "AI Stylist Chat",
    subtitle: "Ask beauty questions",
    description:
      "Chat with Evora AI for style advice, product suggestions and grooming plans.",
    icon: MessageCircle,
    badge: "Chat",
  },
  {
    id: "green",
    title: "Green Salon Index",
    subtitle: "Eco-friendly salon score",
    description:
      "Find salons based on hygiene, eco-score, cruelty-free products and sustainability.",
    icon: Leaf,
    badge: "Eco",
  },
];

function ComingSoonFeature({
  title,
  onBack,
}: {
  title: string;
  onBack: () => void;
}) {
  return (
    <div className="min-h-[520px] flex items-center justify-center">
      <div className="glass-card rounded-3xl p-8 max-w-xl text-center border border-evora-border">
        <div className="w-14 h-14 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center mx-auto mb-4">
          <Sparkles className="w-7 h-7 text-evora-lavender" />
        </div>

        <h2 className="text-2xl font-bold text-evora-text mb-2">{title}</h2>

        <p className="text-evora-muted text-sm leading-relaxed mb-6">
          Is feature ka UI hum next step me connect karenge. Abhi AI Planner
          dashboard ready hai, aur Occasion Mode working option ke form me added hai.
        </p>

        <button
          onClick={onBack}
          className="btn-primary inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>
      </div>
    </div>
  );
}

export default function AIPlanner({ onStartBooking }: AIPlannerProps) {
  const [activeFeature, setActiveFeature] = useState<PlannerFeature>("home");

  const selectedFeature = features.find(
    (feature) => feature.id === activeFeature
  );

  const handleOccasionConfirmBooking = () => {
    const services = [
      {
        id: "occasion-styling-plan",
        name: "Occasion Styling Plan",
        price: 999,
        duration: "90 min",
      },
      {
        id: "hair-beauty-styling",
        name: "Hair & Beauty Styling",
        price: 1499,
        duration: "120 min",
      },
    ];

    const originalAmount = services.reduce(
      (sum, service) => sum + service.price,
      0
    );

    const discountPercentage = 15;
    const discountAmount = Math.round(
      (originalAmount * discountPercentage) / 100
    );
    const finalAmount = originalAmount - discountAmount;

    const draft: BookingDraft = {
      source: "ai-planner",
      salonName: "Evora Partner Salon",
      salonArea: "Near You",
      salonCity: "Selected City",
      services,
      originalAmount,
      discountPercentage,
      discountAmount,
      finalAmount,
    };

    onStartBooking?.(draft);
  };

  if (activeFeature === "occasion") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <OccasionMode onStartBooking={handleOccasionConfirmBooking} />
      </div>
    );
  }

  if (activeFeature === "beauty-twin") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <AIBeautyTwin />
      </div>
    );
  }

  if (activeFeature === "matchmaking") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <AIMatchmakingSearch />
      </div>
    );
  }

  if (activeFeature === "trends") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <HyperlocalTrends />
      </div>
    );
  }

  if (activeFeature === "queue") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <LiveQueuePredictor />
      </div>
    );
  }

  if (activeFeature === "budget") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <BeautyBudgetPlanner />
      </div>
    );
  }

  if (activeFeature === "price") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <PriceNegotiationAI />
      </div>
    );
  }

  if (activeFeature === "mirror") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <ARMirrorPreview />
      </div>
    );
  }

  if (activeFeature === "stylist") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <AIStylistChat />
      </div>
    );
  }

  if (activeFeature === "green") {
    return (
      <div className="w-full">
        <button
          onClick={() => setActiveFeature("home")}
          className="mb-5 inline-flex items-center gap-2 text-sm text-evora-muted hover:text-evora-text transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to AI Planner
        </button>

        <GreenSalonIndex />
      </div>
    );
  }

  if (activeFeature !== "home") {
    return (
      <ComingSoonFeature
        title={selectedFeature?.title ?? "AI Feature"}
        onBack={() => setActiveFeature("home")}
      />
    );
  }

  return (
    <div className="w-full space-y-7">
      <section className="relative overflow-hidden glass-card rounded-[28px] p-6 md:p-8 border border-evora-border">
        <div className="absolute inset-0 bg-glow-violet opacity-70 pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-evora-violet/10 border border-evora-violet/20 text-evora-lavender text-xs font-semibold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Evora Intelligence Suite
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-evora-text tracking-tight mb-3">
              AI Planner <span className="text-gradient">Dashboard</span>
            </h1>

            <p className="text-evora-text-dim text-sm md:text-base max-w-2xl leading-relaxed">
              Plan your complete beauty and grooming journey with AI-powered
              look suggestions, salon matching, price comparison, queue
              prediction and smart booking support.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 min-w-[260px]">
            <div className="glass-card rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-evora-text">10</p>
              <p className="text-xs text-evora-muted mt-1">AI Tools</p>
            </div>

            <div className="glass-card rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-evora-text">98%</p>
              <p className="text-xs text-evora-muted mt-1">Match</p>
            </div>

            <div className="glass-card rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-evora-text">₹</p>
              <p className="text-xs text-evora-muted mt-1">Budget</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-evora-text">
              Choose an AI tool
            </h2>

            <p className="text-sm text-evora-muted mt-1">
              Start with Occasion Mode, then add more smart planner features.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id)}
                className="group text-left glass-card glass-card-hover rounded-3xl p-5 border border-evora-border overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-evora-violet/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-evora-lavender" />
                    </div>

                    <span className="text-[11px] px-2.5 py-1 rounded-full bg-evora-violet/10 border border-evora-violet/20 text-evora-lavender font-semibold">
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-evora-text mb-1">
                    {feature.title}
                  </h3>

                  <p className="text-xs text-evora-lavender mb-3">
                    {feature.subtitle}
                  </p>

                  <p className="text-sm text-evora-muted leading-relaxed mb-5">
                    {feature.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-evora-text-dim">
                      Open feature
                    </span>

                    <ChevronRight className="w-4 h-4 text-evora-muted group-hover:text-evora-lavender transition-colors" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}