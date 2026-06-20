import { useState } from "react";
import { Sparkles, ChevronRight, Search } from "lucide-react";
import { OCCASIONS } from "../data/occasionData";
import type { OccasionKey } from "../types/occasion";

interface OccasionSelectorProps {
  onNext: (occasion: OccasionKey, customDescription: string) => void;
}

export function OccasionSelector({ onNext }: OccasionSelectorProps) {
  const [selected, setSelected] = useState<OccasionKey | null>(null);
  const [description, setDescription] = useState("");

  const canProceed =
    selected !== null && (selected !== "custom" || description.trim().length > 0);

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-evora-violet/10 border border-evora-violet/20 text-evora-lavender text-xs font-medium mb-4">
          <Sparkles className="w-3 h-3" />
          AI Beauty Consultant
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-evora-text mb-2">
          What are you{" "}
          <span className="text-gradient">getting ready for?</span>
        </h2>

        <p className="text-evora-text-dim text-sm md:text-base max-w-md mx-auto">
          Select your occasion and Evora AI will craft the perfect look for you.
        </p>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 mb-8">
        {OCCASIONS.map((occasion) => {
          const isSelected = selected === occasion.key;

          return (
            <button
              key={occasion.key}
              onClick={() => setSelected(occasion.key)}
              className={`group relative flex flex-col items-center gap-2 p-3 md:p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isSelected
                  ? "bg-evora-violet/15 border-evora-violet/50 shadow-glow-sm"
                  : "glass-card border-evora-border hover:border-evora-violet/30 hover:bg-evora-violet/5"
              }`}
            >
              {isSelected && (
                <div className="absolute inset-0 rounded-2xl bg-evora-violet/5 animate-pulse-glow pointer-events-none" />
              )}

              <span className="text-2xl md:text-3xl leading-none">
                {occasion.icon}
              </span>

              <span
                className={`text-xs font-semibold text-center leading-tight ${
                  isSelected
                    ? "text-evora-lavender"
                    : "text-evora-text-dim group-hover:text-evora-text"
                }`}
              >
                {occasion.label}
              </span>

              {isSelected && (
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-evora-violet shadow-[0_0_6px_rgba(124,58,237,0.8)]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="glass-card rounded-2xl p-4 mb-8">
        <label className="block text-xs font-semibold text-evora-lavender mb-2 uppercase tracking-wider">
          Describe the look you want
        </label>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-evora-muted" />

          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder='e.g. "I want a soft glam wedding look under ₹2500"'
            className="w-full bg-evora-deep/50 text-evora-text placeholder-evora-muted text-sm rounded-xl pl-10 pr-4 py-3 border border-evora-border focus:border-evora-violet/50 focus:outline-none focus:ring-1 focus:ring-evora-violet/30 transition-all"
          />
        </div>

        {selected && (
          <p className="text-evora-muted text-xs mt-2">
            Selected:{" "}
            <span className="text-evora-lavender font-medium">
              {OCCASIONS.find((o) => o.key === selected)?.label}
            </span>

            {description && (
              <>
                {" "}
                —{" "}
                <span className="text-evora-text-dim italic">
                  &quot;{description}&quot;
                </span>
              </>
            )}
          </p>
        )}
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => canProceed && onNext(selected!, description)}
          disabled={!canProceed}
          className={`flex items-center gap-2 px-8 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 ${
            canProceed
              ? "btn-primary text-white"
              : "bg-evora-border text-evora-muted cursor-not-allowed"
          }`}
        >
          <Sparkles className="w-4 h-4" />
          Generate My Look
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}