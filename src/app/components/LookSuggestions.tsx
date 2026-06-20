import { useEffect, useState } from "react";
import {
  Clock,
  IndianRupee,
  Sparkles,
  ChevronRight,
  ArrowLeft,
  Wand2,
  Scissors,
  Zap,
} from "lucide-react";
import { LOOK_SUGGESTIONS } from "../data/occasionData";
import type { Gender, LookSuggestion, OccasionKey, VibeTag } from "../types/occasion";

interface LookSuggestionsProps {
  occasion: OccasionKey;
  description: string;
  gender: Gender;
  onSelectLook: (look: LookSuggestion) => void;
  onBack: () => void;
}

const VIBE_COLORS: Record<VibeTag, string> = {
  Elegant: "text-blue-300 bg-blue-500/10 border-blue-500/20",
  Clean: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  Bold: "text-rose-300 bg-rose-500/10 border-rose-500/20",
  Glam: "text-amber-300 bg-amber-500/10 border-amber-500/20",
  Minimal: "text-sky-300 bg-sky-500/10 border-sky-500/20",
};

function AILoadingState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative">
        <div className="w-16 h-16 rounded-full border-2 border-evora-violet/30 border-t-evora-violet animate-spin" />
        <Sparkles className="w-6 h-6 text-evora-lavender absolute inset-0 m-auto animate-pulse" />
      </div>

      <div className="text-center">
        <p className="text-evora-text font-semibold mb-1">AI is crafting your looks…</p>
        <p className="text-evora-muted text-sm">Analyzing occasion, preferences & trends</p>
      </div>

      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-evora-violet animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function ScoreRing({ score }: { score: number }) {
  return (
    <div className="relative w-12 h-12 flex-shrink-0">
      <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(124,58,237,0.15)" strokeWidth="3" />
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="url(#scoreGrad)"
          strokeWidth="3"
          strokeDasharray={`${(score / 100) * 87.96} 87.96`}
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7c3aed" />
            <stop offset="100%" stopColor="#c4b5fd" />
          </linearGradient>
        </defs>
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-evora-lavender">
        {score}
      </span>
    </div>
  );
}

export function LookSuggestions({
  occasion,
  description,
  gender,
  onSelectLook,
  onBack,
}: LookSuggestionsProps) {
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const filtered = LOOK_SUGGESTIONS.filter(
    (look) => look.occasionFit.includes(occasion) || occasion === "custom"
  );

  const looks = filtered.length > 0 ? filtered : LOOK_SUGGESTIONS;

  if (loading) return <AILoadingState />;

  return (
    <div className="animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-xl glass-card border-evora-border hover:border-evora-violet/30 transition-all text-evora-muted hover:text-evora-text"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Wand2 className="w-4 h-4 text-evora-lavender" />
            <span className="text-xs font-semibold text-evora-lavender uppercase tracking-wider">
              AI Look Suggestions
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-evora-text">
            Curated looks for your <span className="text-gradient capitalize">{occasion}</span>
          </h2>

          {description && (
            <p className="text-evora-muted text-xs mt-1 italic">&quot;{description}&quot;</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {looks.map((look, idx) => (
          <div
            key={look.id}
            className="glass-card glass-card-hover rounded-2xl overflow-hidden cursor-pointer animate-slide-up"
            style={{ animationDelay: `${idx * 0.08}s` }}
            onMouseEnter={() => setHoveredId(look.id)}
            onMouseLeave={() => setHoveredId(null)}
          >
            <div className="relative h-44 overflow-hidden">
              <img
                src={look.imageUrl}
                alt={look.name}
                className={`w-full h-full object-cover transition-transform duration-500 ${
                  hoveredId === look.id ? "scale-105" : "scale-100"
                }`}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-evora-card via-transparent to-transparent" />

              <div className="absolute top-3 left-3">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${VIBE_COLORS[look.vibe]}`}>
                  {look.vibe}
                </span>
              </div>

              <div className="absolute top-3 right-3">
                <ScoreRing score={look.aiMatchScore} />
              </div>

              <div className="absolute bottom-3 left-4">
                <h3 className="text-white font-bold text-lg leading-tight drop-shadow-lg">
                  {look.name}
                </h3>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div className="space-y-1.5">
                <div className="flex items-start gap-2 text-sm">
                  <Scissors className="w-3.5 h-3.5 text-evora-lavender mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="text-evora-muted text-xs">Hair</span>
                    <p className="text-evora-text text-xs">{look.hairstyle}</p>
                  </div>
                </div>

                {gender !== "male" && look.makeup && (
                  <div className="flex items-start gap-2 text-sm">
                    <Sparkles className="w-3.5 h-3.5 text-evora-lavender mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-evora-muted text-xs">Makeup</span>
                      <p className="text-evora-text text-xs">{look.makeup}</p>
                    </div>
                  </div>
                )}

                {gender !== "female" && look.beard && (
                  <div className="flex items-start gap-2 text-sm">
                    <Zap className="w-3.5 h-3.5 text-evora-lavender mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-evora-muted text-xs">Beard/Grooming</span>
                      <p className="text-evora-text text-xs">{look.beard}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2 text-sm">
                  <div className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-evora-violet/50" />
                  </div>
                  <div>
                    <span className="text-evora-muted text-xs">Skin Prep</span>
                    <p className="text-evora-text text-xs">{look.skinPrep}</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-evora-border" />

              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-1 text-evora-muted text-xs">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{look.estimatedTime}</span>
                  </div>

                  <div className="flex items-center gap-1 text-evora-muted text-xs">
                    <IndianRupee className="w-3.5 h-3.5" />
                    <span>{look.estimatedCost}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSelectLook(look)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-evora-violet/15 hover:bg-evora-violet/25 border border-evora-violet/25 hover:border-evora-violet/50 text-evora-lavender text-xs font-semibold transition-all"
                >
                  Select
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}