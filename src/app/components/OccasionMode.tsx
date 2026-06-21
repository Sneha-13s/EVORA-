import { useState, type ReactNode } from "react";
import { Sparkles, User, Users, UserCircle } from "lucide-react";
import { StepIndicator } from "./StepIndicator";
import { OccasionSelector } from "./OccasionSelector";
import { LookSuggestions } from "./LookSuggestions";
import { SelectedLookPreview } from "./SelectedLookPreview";
import { LocationSelector } from "./LocationSelector";
import { SalonRecommendations } from "./SalonRecommendations";
import { AIRecommendationSummary } from "./AIRecommendationSummary";
import type {
  OccasionKey,
  LookSuggestion,
  Gender,
  FlowStep,
  Salon,
} from "../types/occasion";

type OccasionModeProps = {
  onStartBooking?: () => void;
};

export function OccasionMode({ onStartBooking }: OccasionModeProps) {
  const [step, setStep] = useState<FlowStep>("occasion");
  const [gender, setGender] = useState<Gender>("neutral");
  const [occasion, setOccasion] = useState<OccasionKey | null>(null);
  const [description, setDescription] = useState("");
  const [selectedLook, setSelectedLook] = useState<LookSuggestion | null>(null);
  const [location, setLocation] = useState("");

  const genderOptions: { value: Gender; label: string; icon: ReactNode }[] = [
    { value: "female", label: "Her", icon: <User className="w-3.5 h-3.5" /> },
    {
      value: "neutral",
      label: "Them",
      icon: <Users className="w-3.5 h-3.5" />,
    },
    {
      value: "male",
      label: "Him",
      icon: <UserCircle className="w-3.5 h-3.5" />,
    },
  ];

  const handleBookingHandoff = () => {
    if (onStartBooking) {
      onStartBooking();
      return;
    }

    alert("Booking handoff is not connected yet.");
  };

  return (
    <div className="w-full relative">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-evora-violet/5 rounded-full blur-3xl" />
        <div className="absolute top-40 left-1/4 w-[400px] h-[300px] bg-evora-lavender/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8">
        <div className="text-center mb-8 sm:mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 mb-4 mx-auto">
            <Sparkles className="w-6 h-6 text-evora-lavender" />
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-evora-text mb-3 tracking-tight">
            Occasion <span className="text-gradient">Mode</span>
          </h1>

          <p className="text-evora-text-dim text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Tell Evora where you&apos;re going, and AI will suggest your best
            look, nearby salons, price range, and booking options.
          </p>

          <div className="inline-flex items-center gap-1 mt-5 p-1 rounded-full glass-card border-evora-border">
            {genderOptions.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setGender(opt.value)}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                  gender === opt.value
                    ? "bg-evora-violet text-white shadow-glow-sm"
                    : "text-evora-muted hover:text-evora-text"
                }`}
              >
                {opt.icon}
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <StepIndicator currentStep={step} />

        <div className="glass-card rounded-3xl p-4 sm:p-6 md:p-8 border-evora-border">
          {step === "occasion" && (
            <OccasionSelector
              onNext={(occ, desc) => {
                setOccasion(occ);
                setDescription(desc);
                setStep("looks");
              }}
            />
          )}

          {step === "looks" && occasion && (
            <LookSuggestions
              occasion={occasion}
              description={description}
              gender={gender}
              onSelectLook={(look) => {
                setSelectedLook(look);
                setStep("look-preview");
              }}
              onBack={() => setStep("occasion")}
            />
          )}

          {step === "look-preview" && selectedLook && (
            <SelectedLookPreview
              look={selectedLook}
              gender={gender}
              onNext={() => setStep("location")}
              onBack={() => setStep("looks")}
            />
          )}

          {step === "location" && (
            <LocationSelector
              onNext={(loc) => {
                setLocation(loc);
                setStep("salons");
              }}
              onBack={() => setStep("look-preview")}
            />
          )}

          {step === "salons" && selectedLook && (
            <SalonRecommendations
              look={selectedLook}
              location={location}
              onSelectSalon={(_salon: Salon) => setStep("summary")}
              onBack={() => setStep("location")}
            />
          )}

          {step === "summary" && selectedLook && (
            <AIRecommendationSummary
              look={selectedLook}
              location={location}
              onContinueBooking={handleBookingHandoff}
              onCompareMoreSalons={() => setStep("salons")}
              onChangeLook={() => setStep("looks")}
            />
          )}
        </div>
      </div>
    </div>
  );
}