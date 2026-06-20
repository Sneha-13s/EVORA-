import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ChevronRight,
  Clock,
  Gift,
  IndianRupee,
  MapPin,
  Navigation,
  Scissors,
  Search,
  Sparkles,
  Star,
  Users,
  Zap,
} from "lucide-react";
import {
  CITY_OPTIONS,
  SALON_EXPLORER_DATA,
  type SalonExplorerItem,
} from "../data/salonExplorerData";

type LocationMode = "select" | "city" | "current";

const crowdStyles: Record<SalonExplorerItem["crowdStatus"], string> = {
  Low: "bg-emerald-500/10 border-emerald-500/25 text-emerald-300",
  Medium: "bg-amber-500/10 border-amber-500/25 text-amber-300",
  High: "bg-rose-500/10 border-rose-500/25 text-rose-300",
};

const availabilityStyles: Record<SalonExplorerItem["availability"], string> = {
  "Available Now": "bg-emerald-500/10 border-emerald-500/25 text-emerald-300",
  "Available Today": "bg-blue-500/10 border-blue-500/25 text-blue-300",
  Busy: "bg-rose-500/10 border-rose-500/25 text-rose-300",
};

function getDistanceNumber(distance: string) {
  return Number(distance.replace("km", "").trim());
}

function SalonExplorerCard({ salon }: { salon: SalonExplorerItem }) {
  return (
    <div className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-evora-border">
      <div className="relative h-44 overflow-hidden">
        <img
          src={salon.imageUrl}
          alt={salon.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-evora-card via-black/20 to-transparent" />

        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          <span
            className={`text-xs px-2.5 py-1 rounded-full border backdrop-blur-md font-semibold ${
              availabilityStyles[salon.availability]
            }`}
          >
            {salon.availability}
          </span>

          <span
            className={`text-xs px-2.5 py-1 rounded-full border backdrop-blur-md font-semibold ${
              crowdStyles[salon.crowdStatus]
            }`}
          >
            Crowd: {salon.crowdStatus}
          </span>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold text-white drop-shadow-lg">
            {salon.name}
          </h3>

          <div className="flex items-center gap-2 text-xs text-white/75 mt-1">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {salon.area}, {salon.city}
            </span>
          </div>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          <div className="flex items-center gap-1 text-evora-text">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="font-semibold">{salon.rating}</span>
            <span className="text-evora-muted">({salon.reviewCount})</span>
          </div>

          <div className="flex items-center gap-1 text-evora-muted">
            <Navigation className="w-3.5 h-3.5 text-evora-lavender" />
            <span>{salon.distance} away</span>
          </div>

          <div className="flex items-center gap-1 text-evora-muted">
            <Clock className="w-3.5 h-3.5 text-evora-lavender" />
            <span>{salon.nextSlot}</span>
          </div>
        </div>

        <div className="rounded-2xl bg-evora-surface/60 border border-evora-border p-4">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-evora-lavender" />
            <p className="text-sm font-semibold text-evora-text">
              Specialists
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {salon.specialists.map((specialist) => (
              <span
                key={specialist}
                className="text-xs px-2.5 py-1 rounded-full bg-evora-violet/10 border border-evora-violet/20 text-evora-lavender"
              >
                {specialist}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Scissors className="w-4 h-4 text-evora-lavender" />
            <p className="text-sm font-semibold text-evora-text">
              Services Available
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {salon.services.map((service) => (
              <span
                key={service}
                className="text-xs px-2.5 py-1 rounded-full bg-evora-surface border border-evora-border text-evora-muted"
              >
                {service}
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-2">
            <Gift className="w-4 h-4 text-emerald-300" />
            <p className="text-sm font-semibold text-evora-text">
              Live Offers
            </p>
          </div>

          <div className="space-y-2">
            {salon.offers.map((offer) => (
              <div
                key={offer}
                className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-xs text-emerald-300"
              >
                {offer}
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-evora-border">
          <div>
            <p className="text-xs text-evora-muted">Starting from</p>
            <div className="flex items-center gap-1 text-evora-text">
              <IndianRupee className="w-4 h-4 text-evora-lavender" />
              <span className="text-lg font-bold">{salon.startingPrice}</span>
            </div>
            <p className="text-xs text-evora-muted">{salon.priceRange}</p>
          </div>

          <button className="btn-primary flex items-center gap-2 text-sm">
            View Details
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function SalonExplorer() {
  const [mode, setMode] = useState<LocationMode>("select");
  const [selectedCity, setSelectedCity] = useState("");
  const [searchText, setSearchText] = useState("");
  const [locating, setLocating] = useState(false);

  const handleCurrentLocation = () => {
    setLocating(true);

    setTimeout(() => {
      setLocating(false);
      setMode("current");
      setSelectedCity("Current Location");
    }, 1200);
  };

  const salonsToShow = useMemo(() => {
    let results = SALON_EXPLORER_DATA;

    if (mode === "city" && selectedCity) {
      results = results.filter((salon) => salon.city === selectedCity);
    }

    if (mode === "current") {
      results = [...results]
        .sort((a, b) => getDistanceNumber(a.distance) - getDistanceNumber(b.distance))
        .slice(0, 5);
    }

    if (searchText.trim()) {
      const query = searchText.toLowerCase();

      results = results.filter((salon) => {
        const searchableText = [
          salon.name,
          salon.city,
          salon.area,
          ...salon.specialists,
          ...salon.services,
          ...salon.offers,
        ]
          .join(" ")
          .toLowerCase();

        return searchableText.includes(query);
      });
    }

    return results;
  }, [mode, selectedCity, searchText]);

  const showResults = mode !== "select";

  return (
    <section className="w-full py-10">
      <div className="max-w-6xl mx-auto px-4">
        {!showResults ? (
          <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
            <div className="text-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-7 h-7 text-evora-lavender" />
              </div>

              <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider mb-2">
                Salon Discovery Hub
              </p>

              <h2 className="text-2xl md:text-4xl font-bold text-evora-text mb-3">
                Where do you want to{" "}
                <span className="text-gradient">explore salons?</span>
              </h2>

              <p className="text-sm text-evora-muted max-w-2xl mx-auto">
                Choose your city or use current location to discover nearby
                salons, specialists, offers, crowd status and availability.
              </p>
            </div>

            <button
              onClick={handleCurrentLocation}
              disabled={locating}
              className="w-full glass-card glass-card-hover rounded-2xl p-5 flex items-center gap-4 text-left border border-evora-border hover:border-evora-violet/30 transition-all mb-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 flex items-center justify-center">
                {locating ? (
                  <div className="w-5 h-5 border-2 border-evora-violet/30 border-t-evora-violet rounded-full animate-spin" />
                ) : (
                  <Navigation className="w-5 h-5 text-evora-lavender" />
                )}
              </div>

              <div className="flex-1">
                <p className="font-semibold text-evora-text">
                  {locating ? "Detecting your location..." : "Use Current Location"}
                </p>
                <p className="text-sm text-evora-muted">
                  Show nearest salons with distance and availability
                </p>
              </div>

              {!locating && (
                <ChevronRight className="w-5 h-5 text-evora-muted" />
              )}
            </button>

            <div className="flex items-center gap-3 mb-6">
              <div className="h-px flex-1 bg-evora-border" />
              <span className="text-xs text-evora-muted">or select city</span>
              <div className="h-px flex-1 bg-evora-border" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {CITY_OPTIONS.map((city) => (
                <button
                  key={city}
                  onClick={() => {
                    setSelectedCity(city);
                    setMode("city");
                  }}
                  className="rounded-2xl border border-evora-border bg-evora-surface/50 p-4 text-left hover:border-evora-violet/40 hover:bg-evora-violet/10 transition-all"
                >
                  <MapPin className="w-5 h-5 text-evora-lavender mb-3" />
                  <p className="font-semibold text-evora-text">{city}</p>
                  <p className="text-xs text-evora-muted mt-1">
                    Explore city salons
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="glass-card rounded-3xl p-5 md:p-6 border border-evora-border">
              <div className="flex flex-col md:flex-row md:items-center gap-4 justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setMode("select");
                      setSelectedCity("");
                      setSearchText("");
                    }}
                    className="p-2 rounded-xl border border-evora-border text-evora-muted hover:text-evora-text hover:border-evora-violet/40 transition-all"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>

                  <div>
                    <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
                      Showing salons for
                    </p>
                    <h2 className="text-2xl font-bold text-evora-text">
                      {selectedCity}
                    </h2>
                  </div>
                </div>

                <div className="relative w-full md:w-80">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-evora-muted" />
                  <input
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Search salon, service, specialist..."
                    className="w-full bg-evora-deep/50 text-evora-text placeholder-evora-muted text-sm rounded-xl pl-10 pr-4 py-3 border border-evora-border focus:border-evora-violet/50 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">
                <div className="rounded-2xl bg-evora-surface/50 border border-evora-border p-4">
                  <Users className="w-5 h-5 text-evora-lavender mb-2" />
                  <p className="text-xl font-bold text-evora-text">
                    {salonsToShow.length}
                  </p>
                  <p className="text-xs text-evora-muted">Salons found</p>
                </div>

                <div className="rounded-2xl bg-evora-surface/50 border border-evora-border p-4">
                  <Zap className="w-5 h-5 text-emerald-300 mb-2" />
                  <p className="text-xl font-bold text-evora-text">
                    {
                      salonsToShow.filter(
                        (salon) => salon.availability === "Available Now"
                      ).length
                    }
                  </p>
                  <p className="text-xs text-evora-muted">Available now</p>
                </div>

                <div className="rounded-2xl bg-evora-surface/50 border border-evora-border p-4">
                  <Gift className="w-5 h-5 text-emerald-300 mb-2" />
                  <p className="text-xl font-bold text-evora-text">
                    {salonsToShow.reduce(
                      (sum, salon) => sum + salon.offers.length,
                      0
                    )}
                  </p>
                  <p className="text-xs text-evora-muted">Live offers</p>
                </div>

                <div className="rounded-2xl bg-evora-surface/50 border border-evora-border p-4">
                  <IndianRupee className="w-5 h-5 text-evora-lavender mb-2" />
                  <p className="text-xl font-bold text-evora-text">
                    ₹
                    {salonsToShow.length > 0
                      ? Math.min(
                          ...salonsToShow.map((salon) => salon.startingPrice)
                        )
                      : 0}
                  </p>
                  <p className="text-xs text-evora-muted">Lowest starting</p>
                </div>
              </div>
            </div>

            {salonsToShow.length === 0 ? (
              <div className="glass-card rounded-3xl p-10 text-center border border-evora-border">
                <AlertCircle className="w-10 h-10 text-evora-lavender mx-auto mb-3" />
                <h3 className="text-xl font-bold text-evora-text mb-2">
                  No salons found
                </h3>
                <p className="text-sm text-evora-muted">
                  Try another city, service or specialist.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {salonsToShow.map((salon) => (
                  <SalonExplorerCard key={salon.id} salon={salon} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}