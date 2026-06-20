import { useState } from "react";
import { MapPin, Navigation, Search, ChevronRight, ArrowLeft } from "lucide-react";

interface LocationSelectorProps {
  onNext: (location: string) => void;
  onBack: () => void;
}

const QUICK_LOCATIONS = ["Bengaluru", "Mumbai", "Delhi", "Hyderabad", "Chennai", "Pune"];

export function LocationSelector({ onNext, onBack }: LocationSelectorProps) {
  const [manualInput, setManualInput] = useState("");
  const [locating, setLocating] = useState(false);

  const handleCurrentLocation = () => {
    setLocating(true);
    setTimeout(() => {
      setLocating(false);
      onNext("Current Location");
    }, 1000);
  };

  const canProceed = manualInput.trim().length > 0;

  return (
    <div className="animate-fade-in max-w-lg mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <button
          onClick={onBack}
          className="p-2 rounded-xl glass-card border-evora-border hover:border-evora-violet/30 transition-all text-evora-muted hover:text-evora-text"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>

        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <MapPin className="w-4 h-4 text-evora-lavender" />
            <span className="text-xs font-semibold text-evora-lavender uppercase tracking-wider">
              Find Salons for This Look
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-bold text-evora-text">
            Where should we <span className="text-gradient">search?</span>
          </h2>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleCurrentLocation}
          disabled={locating}
          className="w-full glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 text-left border-evora-border hover:border-evora-violet/30 transition-all"
        >
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 flex items-center justify-center flex-shrink-0">
            {locating ? (
              <div className="w-5 h-5 border-2 border-evora-violet/30 border-t-evora-violet rounded-full animate-spin" />
            ) : (
              <Navigation className="w-5 h-5 text-evora-lavender" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <p className="font-semibold text-evora-text text-sm">
              {locating ? "Detecting your location…" : "Use Current Location"}
            </p>
            <p className="text-evora-muted text-xs mt-0.5">
              Auto-detect via GPS for nearest salons
            </p>
          </div>

          {!locating && <ChevronRight className="w-4 h-4 text-evora-muted flex-shrink-0" />}
        </button>

        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-evora-border" />
          <span className="text-xs text-evora-muted font-medium">or</span>
          <div className="flex-1 h-px bg-evora-border" />
        </div>

        <div className="glass-card rounded-2xl p-4">
          <label className="block text-xs font-semibold text-evora-lavender mb-2 uppercase tracking-wider">
            Enter City or Area
          </label>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-evora-muted" />
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && canProceed && onNext(manualInput)}
              placeholder="e.g. Koramangala, Bengaluru"
              className="w-full bg-evora-deep/50 text-evora-text placeholder-evora-muted text-sm rounded-xl pl-10 pr-4 py-3 border border-evora-border focus:border-evora-violet/50 focus:outline-none focus:ring-1 focus:ring-evora-violet/30 transition-all"
            />
          </div>

          <div className="flex flex-wrap gap-2 mt-3">
            {QUICK_LOCATIONS.map((city) => (
              <button
                key={city}
                onClick={() => setManualInput(city)}
                className={`text-xs px-3 py-1.5 rounded-full border transition-all ${
                  manualInput === city
                    ? "bg-evora-violet/15 border-evora-violet/40 text-evora-lavender"
                    : "border-evora-border text-evora-muted hover:border-evora-violet/25 hover:text-evora-text"
                }`}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={() => canProceed && onNext(manualInput)}
          disabled={!canProceed}
          className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-semibold text-sm transition-all duration-200 ${
            canProceed ? "btn-primary text-white" : "bg-evora-border text-evora-muted cursor-not-allowed"
          }`}
        >
          <MapPin className="w-4 h-4" />
          Search Nearby Salons
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}