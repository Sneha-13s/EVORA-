import {
  Trophy,
  IndianRupee,
  Navigation,
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Zap,
  TrendingUp,
} from "lucide-react";
import { MOCK_SALONS } from "../data/occasionData";
import type { LookSuggestion } from "../types/occasion";

interface AIRecommendationSummaryProps {
  look: LookSuggestion;
  location: string;
  onContinueBooking: () => void;
  onCompareMoreSalons: () => void;
  onChangeLook: () => void;
}

export function AIRecommendationSummary({
  look,
  location,
  onContinueBooking,
  onCompareMoreSalons,
  onChangeLook,
}: AIRecommendationSummaryProps) {
  const bestMatch = MOCK_SALONS.find((s) => s.badge === "Best Match") ?? MOCK_SALONS[0];
  const cheapest = MOCK_SALONS.find((s) => s.badge === "Cheapest") ?? MOCK_SALONS[1];
  const nearest = MOCK_SALONS.find((s) => s.badge === "Nearest") ?? MOCK_SALONS[2];

  const priceRange = "₹1,850 – ₹2,750";
  const suggestedSalon = bestMatch;

  const summaryCards = [
    {
      label: "Best Match",
      salon: bestMatch.name,
      detail: `${bestMatch.matchPercentage}% match · ${bestMatch.rating}★`,
      icon: <Trophy className="w-4 h-4 text-evora-lavender" />,
      colorClass: "border-evora-violet/25 bg-evora-violet/5",
    },
    {
      label: "Cheapest Option",
      salon: cheapest.name,
      detail: `${cheapest.estimatedPrice} · ${cheapest.distance}`,
      icon: <IndianRupee className="w-4 h-4 text-emerald-300" />,
      colorClass: "border-emerald-500/20 bg-emerald-500/5",
    },
    {
      label: "Nearest to You",
      salon: nearest.name,
      detail: `${nearest.distance} · Slot: ${nearest.availableSlot}`,
      icon: <Navigation className="w-4 h-4 text-blue-300" />,
      colorClass: "border-blue-500/20 bg-blue-500/5",
    },
  ];

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-evora-lavender" />
          <span className="text-xs font-semibold text-evora-lavender uppercase tracking-wider">
            AI Recommendation Summary
          </span>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
          Best recommendation <span className="text-gradient">for you</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {summaryCards.map((card) => (
          <div
            key={card.label}
            className={`glass-card rounded-2xl p-4 border ${card.colorClass}`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center">
                {card.icon}
              </div>

              <span className="text-xs font-semibold text-evora-muted uppercase tracking-wider">
                {card.label}
              </span>
            </div>

            <p className="text-evora-text font-semibold text-sm mb-1">{card.salon}</p>
            <p className="text-evora-muted text-xs">{card.detail}</p>
          </div>
        ))}
      </div>

      <div className="relative glass-card rounded-3xl p-5 sm:p-6 mb-8 border border-evora-violet/25 overflow-hidden">
        <div className="absolute inset-0 bg-glow-violet opacity-60 pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-start gap-5">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-xl bg-evora-violet/20 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-evora-lavender" />
              </div>

              <span className="text-sm font-semibold text-evora-lavender">
                Evora AI Suggests
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2">
                <span className="text-xs text-evora-muted w-28 flex-shrink-0">Selected Look</span>
                <span className="text-sm font-semibold text-evora-text">{look.name}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-evora-muted w-28 flex-shrink-0">Top Choice</span>
                <span className="text-sm font-semibold text-evora-text">{suggestedSalon.name}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-evora-muted w-28 flex-shrink-0">Price Range</span>
                <span className="text-sm font-semibold text-evora-text">{priceRange}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-evora-muted w-28 flex-shrink-0">Location</span>
                <span className="text-sm font-semibold text-evora-text">{location}</span>
              </div>
            </div>

            <div className="bg-evora-violet/10 rounded-xl p-3 border border-evora-violet/20">
              <div className="flex items-start gap-2">
                <Zap className="w-4 h-4 text-evora-lavender flex-shrink-0 mt-0.5" />

                <p className="text-evora-text-dim text-sm leading-relaxed">
                  Based on your{" "}
                  <span className="text-evora-lavender font-medium">{look.name}</span>, we
                  recommend{" "}
                  <span className="text-evora-lavender font-medium">{suggestedSalon.name}</span>.
                  It scores highest for look compatibility ({suggestedSalon.matchPercentage}%),
                  has a strong rating ({suggestedSalon.rating}★), and offers your first available
                  slot at {suggestedSalon.availableSlot}.
                </p>
              </div>
            </div>
          </div>

          <div className="md:w-52 flex-shrink-0">
            <div className="rounded-2xl overflow-hidden border border-evora-border">
              <div className="h-28 overflow-hidden">
                <img
                  src={suggestedSalon.imageUrl}
                  alt={suggestedSalon.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-3 bg-evora-card">
                <p className="text-evora-text font-semibold text-sm">{suggestedSalon.name}</p>
                <p className="text-evora-muted text-xs mt-0.5">{suggestedSalon.estimatedPrice}</p>

                <div className="mt-2 h-1 rounded-full bg-evora-border overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-evora-violet to-evora-lavender"
                    style={{ width: `${suggestedSalon.matchPercentage}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={onContinueBooking}
          className="btn-primary flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm"
        >
          <Sparkles className="w-4 h-4" />
          Continue to Booking
          <ChevronRight className="w-4 h-4" />
        </button>

        <button
          onClick={onCompareMoreSalons}
          className="btn-ghost flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm"
        >
          Compare More Salons
        </button>

        <button
          onClick={onChangeLook}
          className="flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-medium border border-evora-border text-evora-muted hover:border-evora-subtle hover:text-evora-text transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Change Look
        </button>
      </div>
    </div>
  );
}