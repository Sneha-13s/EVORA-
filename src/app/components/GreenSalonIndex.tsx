import { Leaf, ShieldCheck, Recycle, Droplets, Star, Sparkles } from "lucide-react";
import { MOCK_SALONS } from "../data/occasionData";

type GreenSalon = {
  salonId: string;
  ecoScore: number;
  hygieneScore: number;
  crueltyFree: boolean;
  organicProducts: boolean;
  waterSaving: boolean;
  recyclablePackaging: boolean;
};

const GREEN_DATA: GreenSalon[] = [
  {
    salonId: "salon-1",
    ecoScore: 88,
    hygieneScore: 94,
    crueltyFree: true,
    organicProducts: true,
    waterSaving: false,
    recyclablePackaging: true,
  },
  {
    salonId: "salon-2",
    ecoScore: 76,
    hygieneScore: 89,
    crueltyFree: true,
    organicProducts: false,
    waterSaving: true,
    recyclablePackaging: false,
  },
  {
    salonId: "salon-3",
    ecoScore: 91,
    hygieneScore: 96,
    crueltyFree: true,
    organicProducts: true,
    waterSaving: true,
    recyclablePackaging: true,
  },
  {
    salonId: "salon-4",
    ecoScore: 69,
    hygieneScore: 84,
    crueltyFree: false,
    organicProducts: true,
    waterSaving: false,
    recyclablePackaging: true,
  },
];

function getScoreLabel(score: number) {
  if (score >= 85) return "Excellent";
  if (score >= 70) return "Good";
  return "Average";
}

function ScoreCircle({ score }: { score: number }) {
  return (
    <div className="relative w-16 h-16 flex-shrink-0">
      <svg className="w-16 h-16 -rotate-90" viewBox="0 0 36 36">
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="3"
        />
        <circle
          cx="18"
          cy="18"
          r="14"
          fill="none"
          stroke="#34d399"
          strokeWidth="3"
          strokeDasharray={`${(score / 100) * 87.96} 87.96`}
          strokeLinecap="round"
        />
      </svg>

      <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-emerald-300">
        {score}
      </span>
    </div>
  );
}

export function GreenSalonIndex() {
  const greenSalons = MOCK_SALONS.map((salon) => {
    const green =
      GREEN_DATA.find((item) => item.salonId === salon.id) ?? GREEN_DATA[0];

    return {
      ...salon,
      green,
    };
  }).sort((a, b) => b.green.ecoScore - a.green.ecoScore);

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center">
            <Leaf className="w-6 h-6 text-emerald-300" />
          </div>

          <div>
            <p className="text-xs text-emerald-300 font-semibold uppercase tracking-wider">
              Green Salon Index
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Choose cleaner and eco-friendly salons
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm max-w-2xl">
          Evora ranks salons based on hygiene, eco-friendly products,
          cruelty-free practices, water saving and recyclable packaging.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {greenSalons.map((salon) => (
          <div
            key={salon.id}
            className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-evora-border"
          >
            <div className="h-40 overflow-hidden relative">
              <img
                src={salon.imageUrl}
                alt={salon.name}
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-evora-card via-black/20 to-transparent" />

              <div className="absolute top-3 left-3">
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 font-semibold backdrop-blur-md">
                  <Leaf className="w-3 h-3" />
                  {getScoreLabel(salon.green.ecoScore)}
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4">
                <h3 className="text-xl font-bold text-white drop-shadow-lg">
                  {salon.name}
                </h3>
                <p className="text-xs text-white/70">{salon.address}</p>
              </div>
            </div>

            <div className="p-5">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <p className="text-xs text-evora-muted mb-1">Eco Score</p>
                  <h4 className="text-lg font-bold text-evora-text">
                    {getScoreLabel(salon.green.ecoScore)}
                  </h4>
                </div>

                <ScoreCircle score={salon.green.ecoScore} />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="rounded-2xl border border-evora-border bg-evora-surface/60 p-3">
                  <ShieldCheck className="w-4 h-4 text-evora-lavender mb-2" />
                  <p className="text-xs text-evora-muted">Hygiene</p>
                  <p className="text-sm font-bold text-evora-text">
                    {salon.green.hygieneScore}%
                  </p>
                </div>

                <div className="rounded-2xl border border-evora-border bg-evora-surface/60 p-3">
                  <Star className="w-4 h-4 text-amber-400 mb-2" />
                  <p className="text-xs text-evora-muted">Rating</p>
                  <p className="text-sm font-bold text-evora-text">
                    {salon.rating}★
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {salon.green.crueltyFree && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    Cruelty-free
                  </span>
                )}

                {salon.green.organicProducts && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    Organic products
                  </span>
                )}

                {salon.green.waterSaving && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300">
                    <Droplets className="inline w-3 h-3 mr-1" />
                    Water saving
                  </span>
                )}

                {salon.green.recyclablePackaging && (
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
                    <Recycle className="inline w-3 h-3 mr-1" />
                    Recyclable
                  </span>
                )}
              </div>

              <div className="mt-5 glass-card rounded-2xl p-4 border border-emerald-500/20 bg-emerald-500/5">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-4 h-4 text-emerald-300 mt-0.5" />
                  <p className="text-sm text-evora-text-dim leading-relaxed">
                    Evora recommends this salon for users who prefer cleaner,
                    safer and more sustainable salon services.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}