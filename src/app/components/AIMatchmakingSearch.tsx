import { useState } from "react";
import {
  Search,
  MapPin,
  Star,
  Sparkles,
  Clock,
  ChevronRight,
} from "lucide-react";
import { MOCK_SALONS } from "../data/occasionData";

type SalonIntent =
  | "bridal"
  | "makeup"
  | "hair"
  | "grooming"
  | "facial"
  | "budget"
  | "nearby"
  | "general";

function getIntent(query: string): SalonIntent {
  const q = query.toLowerCase();

  if (q.includes("bridal") || q.includes("wedding")) return "bridal";
  if (q.includes("makeup") || q.includes("party")) return "makeup";
  if (q.includes("hair") || q.includes("haircut") || q.includes("keratin")) return "hair";
  if (q.includes("beard") || q.includes("grooming") || q.includes("trim")) return "grooming";
  if (q.includes("facial") || q.includes("skin")) return "facial";
  if (q.includes("cheap") || q.includes("budget") || q.includes("under") || q.includes("low")) {
    return "budget";
  }
  if (q.includes("near") || q.includes("nearest") || q.includes("nearby")) return "nearby";

  return "general";
}

function getPriceNumber(price: string) {
  return Number(price.replace(/[₹,\s]/g, "")) || 999999;
}

function getDistanceNumber(distance: string) {
  return Number(distance.replace("km", "").trim()) || 999999;
}

function extractBudget(query: string) {
  const q = query.toLowerCase();

  const underMatch = q.match(/under\s*₹?\s*(\d+)/);
  const rupeeMatch = q.match(/₹\s*(\d+)/);
  const numberMatch = q.match(/\b(\d{3,5})\b/);

  if (underMatch) return Number(underMatch[1]);
  if (rupeeMatch) return Number(rupeeMatch[1]);

  if (
    numberMatch &&
    (q.includes("under") || q.includes("budget") || q.includes("cheap") || q.includes("low"))
  ) {
    return Number(numberMatch[1]);
  }

  return null;
}

function getMatchedSalons(query: string) {
  const intent = getIntent(query);
  const budget = extractBudget(query);

  let result = MOCK_SALONS.filter((salon) => {
    const services = salon.services.join(" ").toLowerCase();

    if (intent === "bridal") {
      return services.includes("bridal") || services.includes("makeup");
    }

    if (intent === "makeup") {
      return services.includes("makeup");
    }

    if (intent === "hair") {
      return services.includes("hair") || services.includes("keratin");
    }

    if (intent === "grooming") {
      return services.includes("grooming") || services.includes("beard");
    }

    if (intent === "facial") {
      return services.includes("facial") || services.includes("skin");
    }

    return true;
  });

  if (budget !== null) {
    result = result.filter((salon) => getPriceNumber(salon.estimatedPrice) <= budget);
  }

  if (intent === "nearby") {
    return [...result].sort(
      (a, b) => getDistanceNumber(a.distance) - getDistanceNumber(b.distance)
    );
  }

  if (intent === "budget" || budget !== null) {
    return [...result].sort(
      (a, b) => getPriceNumber(a.estimatedPrice) - getPriceNumber(b.estimatedPrice)
    );
  }

  return [...result].sort((a, b) => b.matchPercentage - a.matchPercentage);
}

export function AIMatchmakingSearch() {
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);

  const suggestions = [
    "Bridal makeup under ₹2500",
    "Haircut and beard trim near me",
    "Best facial with short wait time",
    "Party makeup available today",
    "Makeup under 500",
  ];

  const matchedSalons = getMatchedSalons(query);
  const intent = getIntent(query);

  const handleSearch = () => {
    if (!query.trim()) return;
    setSearched(true);
  };

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <Search className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              AI Salon Matchmaking
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Find the right salon by need
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Type what you need. Evora will filter salons based on service, budget,
          distance, rating, and availability.
        </p>

        <div className="glass-card rounded-2xl p-4 border border-evora-border">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-evora-muted" />

              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearched(false);
                }}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="e.g. Makeup under ₹500 near me"
                className="w-full bg-evora-deep/50 text-evora-text placeholder-evora-muted text-sm rounded-xl pl-10 pr-4 py-3 border border-evora-border focus:border-evora-violet/50 focus:outline-none"
              />
            </div>

            <button
              onClick={handleSearch}
              className="btn-primary flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              Search
            </button>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => {
                  setQuery(item);
                  setSearched(true);
                }}
                className="text-xs px-3 py-1.5 rounded-full border border-evora-border text-evora-muted hover:text-evora-text hover:border-evora-violet/40 transition-all"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {searched && (
        <>
          <div className="glass-card rounded-2xl px-4 py-3 border border-evora-border">
            <p className="text-sm text-evora-text">
              Showing results for{" "}
              <span className="text-evora-lavender font-semibold">{intent}</span>{" "}
              search:{" "}
              <span className="text-evora-text-dim">&quot;{query}&quot;</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {matchedSalons.length === 0 && (
              <div className="glass-card rounded-3xl p-8 text-center border border-evora-border md:col-span-2">
                <Sparkles className="w-10 h-10 text-evora-lavender mx-auto mb-3" />

                <h3 className="text-xl font-bold text-evora-text mb-2">
                  No salons found
                </h3>

                <p className="text-sm text-evora-muted max-w-md mx-auto">
                  We could not find salons matching your service and budget. Try
                  increasing your budget or searching a different service.
                </p>
              </div>
            )}

            {matchedSalons.map((salon) => (
              <div
                key={salon.id}
                className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-evora-border"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={salon.imageUrl}
                    alt={salon.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-evora-text">
                        {salon.name}
                      </h3>
                      <p className="text-xs text-evora-muted mt-1">
                        {salon.address}
                      </p>
                    </div>

                    <span className="text-xs px-2.5 py-1 rounded-full bg-evora-violet/10 border border-evora-violet/20 text-evora-lavender font-semibold">
                      {salon.matchPercentage}% match
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs text-evora-muted mb-4">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                      {salon.rating}
                    </span>

                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {salon.distance}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {salon.availableSlot}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {salon.services.slice(0, 4).map((service) => (
                      <span
                        key={service}
                        className="text-xs px-2 py-0.5 rounded-full bg-evora-surface border border-evora-border text-evora-muted"
                      >
                        {service}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-evora-muted">Estimated price</p>
                      <p className="text-lg font-bold text-evora-text">
                        {salon.estimatedPrice}
                      </p>
                    </div>

                    <button className="btn-ghost flex items-center gap-1.5 text-sm">
                      View
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}