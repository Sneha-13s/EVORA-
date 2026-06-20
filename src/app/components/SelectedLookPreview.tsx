import {
  Clock,
  IndianRupee,
  Scissors,
  Sparkles,
  Zap,
  ChevronRight,
  ArrowLeft,
  Star,
} from "lucide-react";
import type { Gender, LookSuggestion, VibeTag } from "../types/occasion";

interface SelectedLookPreviewProps {
  look: LookSuggestion;
  gender: Gender;
  onNext: () => void;
  onBack: () => void;
}

const VIBE_COLORS: Record<VibeTag, string> = {
  Elegant: "text-blue-300 bg-blue-500/10 border-blue-500/20",
  Clean: "text-emerald-300 bg-emerald-500/10 border-emerald-500/20",
  Bold: "text-rose-300 bg-rose-500/10 border-rose-500/20",
  Glam: "text-amber-300 bg-amber-500/10 border-amber-500/20",
  Minimal: "text-sky-300 bg-sky-500/10 border-sky-500/20",
};

function SuitabilityBar({ score }: { score: number }) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs text-evora-muted">AI Suitability Score</span>
        <span className="text-sm font-bold text-evora-lavender">{score}%</span>
      </div>

      <div className="h-2 rounded-full bg-evora-border overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-evora-violet to-evora-lavender transition-all duration-700"
          style={{ width: `${score}%` }}
        />
      </div>
    </div>
  );
}

export function SelectedLookPreview({ look, gender, onNext, onBack }: SelectedLookPreviewProps) {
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
            <Star className="w-4 h-4 text-evora-lavender fill-evora-lavender" />
            <span className="text-xs font-semibold text-evora-lavender uppercase tracking-wider">
              Your Selected Look
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-evora-text">
            <span className="text-gradient">{look.name}</span>
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <div className="relative rounded-2xl overflow-hidden aspect-[3/4]">
            <img src={look.imageUrl} alt={look.name} className="w-full h-full object-cover" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

            <div className="absolute top-4 left-4 right-4 flex justify-between">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-sm text-white border border-white/10">
                Preview Look
              </span>

              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${VIBE_COLORS[look.vibe]}`}>
                {look.vibe}
              </span>
            </div>

            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white/80 text-xs italic font-medium text-center">
                &quot;This is how your final look may feel.&quot;
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="glass-card rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-evora-text mb-3">Look Details</h3>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                  <Scissors className="w-4 h-4 text-evora-lavender" />
                </div>
                <div>
                  <p className="text-xs text-evora-muted mb-0.5">Hairstyle</p>
                  <p className="text-sm text-evora-text">{look.hairstyle}</p>
                </div>
              </div>

              {gender !== "male" && look.makeup && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-evora-lavender" />
                  </div>
                  <div>
                    <p className="text-xs text-evora-muted mb-0.5">Makeup</p>
                    <p className="text-sm text-evora-text">{look.makeup}</p>
                  </div>
                </div>
              )}

              {gender !== "female" && look.beard && (
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-4 h-4 text-evora-lavender" />
                  </div>
                  <div>
                    <p className="text-xs text-evora-muted mb-0.5">Beard / Grooming</p>
                    <p className="text-sm text-evora-text">{look.beard}</p>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                  <div className="w-3 h-3 rounded-full bg-evora-lavender/60" />
                </div>
                <div>
                  <p className="text-xs text-evora-muted mb-0.5">Skin Preparation</p>
                  <p className="text-sm text-evora-text">{look.skinPrep}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-evora-lavender" />
              </div>
              <div>
                <p className="text-xs text-evora-muted">Duration</p>
                <p className="text-sm font-bold text-evora-text">{look.estimatedTime}</p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
                <IndianRupee className="w-5 h-5 text-evora-lavender" />
              </div>
              <div>
                <p className="text-xs text-evora-muted">Est. Price</p>
                <p className="text-sm font-bold text-evora-text">{look.estimatedCost}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-4">
            <SuitabilityBar score={look.aiMatchScore} />
          </div>

          <button
            onClick={onNext}
            className="btn-primary flex items-center justify-center gap-2 w-full py-3.5 rounded-2xl"
          >
            <Sparkles className="w-4 h-4" />
            Find Salons for This Look
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}