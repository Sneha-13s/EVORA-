import { useState, type ReactNode } from "react";
import {
  Star,
  MapPin,
  Clock,
  CheckCircle,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  IndianRupee,
  Trophy,
  Zap,
  Navigation,
} from "lucide-react";
import { MOCK_SALONS } from "../data/occasionData";
import type { LookSuggestion, Salon, SalonBadge } from "../types/occasion";

interface SalonRecommendationsProps {
  look: LookSuggestion;
  location: string;
  onSelectSalon: (salon: Salon) => void;
  onBack: () => void;
}

const BADGE_STYLES: Record<SalonBadge, string> = {
  "Best Match": "bg-evora-violet/20 border-evora-violet/40 text-evora-lavender",
  Cheapest: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300",
  Nearest: "bg-blue-500/15 border-blue-500/30 text-blue-300",
};

const BADGE_ICONS: Record<SalonBadge, ReactNode> = {
  "Best Match": <Trophy className="w-3 h-3" />,
  Cheapest: <IndianRupee className="w-3 h-3" />,
  Nearest: <Navigation className="w-3 h-3" />,
};

function SalonCard({
  salon,
  onSelect,
  delay,
}: {
  salon: Salon;
  onSelect: () => void;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="glass-card glass-card-hover rounded-2xl overflow-hidden animate-slide-up"
      style={{ animationDelay: `${delay}s` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={salon.imageUrl}
          alt={salon.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${
            hovered ? "scale-105" : "scale-100"
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-evora-card via-evora-card/20 to-transparent" />

        {salon.badge && (
          <div className="absolute top-3 left-3">
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${
                BADGE_STYLES[salon.badge]
              }`}
            >
              {BADGE_ICONS[salon.badge]}
              {salon.badge}
            </span>
          </div>
        )}

        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-white font-bold text-lg leading-tight drop-shadow-lg">
            {salon.name}
          </h3>
          <p className="text-white/60 text-xs">{salon.address}</p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-sm font-semibold text-evora-text">{salon.rating}</span>
            <span className="text-xs text-evora-muted">({salon.reviewCount})</span>
          </div>

          <div className="flex items-center gap-1 text-evora-muted text-xs">
            <MapPin className="w-3.5 h-3.5" />
            <span>{salon.distance}</span>
          </div>

          <div className="flex items-center gap-1 text-evora-muted text-xs">
            <Clock className="w-3.5 h-3.5" />
            <span className="text-emerald-400 font-medium">{salon.availableSlot}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {salon.services.map((service) => (
            <span
              key={service}
              className="text-xs px-2 py-0.5 rounded-full bg-evora-surface border border-evora-border text-evora-muted"
            >
              {service}
            </span>
          ))}
        </div>

        <div className="space-y-1">
          <div className="flex justify-between items-center">
            <span className="text-xs text-evora-muted">Look Match</span>
            <span className="text-xs font-bold text-evora-lavender">
              {salon.matchPercentage}%
            </span>
          </div>

          <div className="h-1.5 rounded-full bg-evora-border overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-evora-violet to-evora-lavender transition-all duration-700"
              style={{ width: `${salon.matchPercentage}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div>
            <p className="text-xs text-evora-muted">Est. price for look</p>
            <p className="text-base font-bold text-evora-text">{salon.estimatedPrice}</p>
          </div>

          <button
            onClick={onSelect}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-evora-violet/15 hover:bg-evora-violet/25 border border-evora-violet/25 hover:border-evora-violet/50 text-evora-lavender text-sm font-semibold transition-all"
          >
            View Salon
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SalonRecommendations({
  look,
  location,
  onSelectSalon,
  onBack,
}: SalonRecommendationsProps) {
  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBack}
          className="p-2 rounded-xl glass-card border-evora-border hover:border-evora-violet/30 transition-all text-evora-muted hover:text-evora-text"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Sparkles className="w-4 h-4 text-evora-lavender" />
            <span className="text-xs font-semibold text-evora-lavender uppercase tracking-wider">
              Nearby Salons
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-evora-text">
            Top picks near <span className="text-gradient">{location}</span>
          </h2>
        </div>
      </div>

      <div className="glass-card rounded-2xl px-4 py-3 mb-6 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-evora-text-dim text-sm">
            Showing salons for{" "}
            <span className="text-evora-lavender font-semibold">{look.name}</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-evora-muted text-xs sm:ml-auto">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          {MOCK_SALONS.length} salons matched
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_SALONS.map((salon, idx) => (
          <SalonCard
            key={salon.id}
            salon={salon}
            onSelect={() => onSelectSalon(salon)}
            delay={idx * 0.08}
          />
        ))}
      </div>
    </div>
  );
}