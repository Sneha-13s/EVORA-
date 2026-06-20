import { useMemo, useState } from "react";
import type { BookingDraft } from "../types/booking";
import {
  Search,
  Sparkles,
  ChevronRight,
  X,
  Plus,
  CheckCircle,
  Clock,
  IndianRupee,
  Star,
  Building2,
  Gift,
  Wand2,
  Scissors,
  MapPin,
} from "lucide-react";

import {
  MOCK_SERVICES,
  SERVICE_CATEGORIES,
  MOCK_OFFERS,
} from "../data/serviceData";

import type {
  Service,
  ServiceCategory,
  SelectedService,
} from "../types/service";

import { SalonExplorer } from "../components/SalonExplorer";

interface ServicesProps {
  onOpenAIPlanner?: () => void;
  onStartBooking?: (draft: BookingDraft) => void;
}

export function Services({ onOpenAIPlanner, onStartBooking }: ServicesProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | "all">(
    "all"
  );
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>(
    []
  );
  const [showSalonExplorer, setShowSalonExplorer] = useState(false);

  const budgetMatch = searchQuery.toLowerCase().match(/under\s*₹?(\d+)/);
  const budget = budgetMatch ? Number(budgetMatch[1]) : null;

  const filteredServices = useMemo(() => {
    let results = MOCK_SERVICES;

    if (activeCategory !== "all") {
      results = results.filter((service) => service.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      results = results.filter((service) => {
        const searchableText = [
          service.name,
          service.description,
          service.category,
          ...service.bestFor,
        ]
          .join(" ")
          .toLowerCase();

        const words = query
          .replace(/under\s*₹?\d+/g, "")
          .split(" ")
          .filter(Boolean);

        const matchesText =
          searchableText.includes(query) ||
          words.some((word) => searchableText.includes(word));

        const matchesBudget = budget ? service.startingPrice <= budget : true;

        return matchesText && matchesBudget;
      });
    }

    return results;
  }, [activeCategory, searchQuery, budget]);

  const recommendedServices = useMemo(() => {
    return MOCK_SERVICES.filter(
      (service) => service.rating >= 4.7 || service.hasOffer
    ).slice(0, 6);
  }, []);

  const toggleService = (service: Service) => {
    setSelectedServices((prev) => {
      const alreadyAdded = prev.some((item) => item.service.id === service.id);

      if (alreadyAdded) {
        return prev.filter((item) => item.service.id !== service.id);
      }

      return [...prev, { service, quantity: 1 }];
    });
  };

  const isSelected = (serviceId: string) => {
    return selectedServices.some((item) => item.service.id === serviceId);
  };

  const totalPrice = selectedServices.reduce(
    (sum, item) => sum + item.service.startingPrice * item.quantity,
    0
  );

  const handleExploreSalons = () => {
    setShowSalonExplorer(true);

    setTimeout(() => {
      document
        .getElementById("salon-explorer")
        ?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };
  const handleBookSelectedPlan = () => {
    if (selectedServices.length === 0) return;

    const originalAmount = selectedServices.reduce(
      (sum, item) => sum + item.service.startingPrice * item.quantity,
      0
    );

    const discountPercentage = originalAmount >= 1500 ? 20 : 10;
    const discountAmount = Math.round(
      (originalAmount * discountPercentage) / 100
    );
    const finalAmount = originalAmount - discountAmount;

    const draft: BookingDraft = {
      source: "services",
      salonName: "Lumière Studio",
      salonArea: "MG Road",
      salonCity: "Bengaluru",
      services: selectedServices.map((item) => ({
        id: item.service.id,
        name: item.service.name,
        price: item.service.startingPrice,
        duration: item.service.duration,
      })),
      originalAmount,
      discountPercentage,
      discountAmount,
      finalAmount,
    };

    onStartBooking?.(draft);
  };

  return (
    <div className="w-full bg-evora-black">
      <section className="relative px-4 pt-12 pb-10 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-evora-violet/20 rounded-full blur-[150px]" />
          <div className="absolute bottom-[-30%] left-[-15%] w-[500px] h-[500px] bg-evora-lavender/10 rounded-full blur-[120px]" />
        </div>

        <div className="relative max-w-6xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-evora-lavender" />
            <span className="text-xs font-semibold text-evora-lavender uppercase tracking-wider">
              Smart Salon Discovery
            </span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-evora-text leading-tight mb-4">
            Find salons, specialists,
            <br />
            <span className="text-gradient">offers and services near you.</span>
          </h1>

          <p className="text-lg text-evora-text-dim max-w-2xl mb-8">
            Explore salons by city or current location, compare specialists,
            check live offers, crowd status, availability and service pricing.
          </p>

          <div className="flex flex-wrap gap-4">
            <button
              onClick={handleExploreSalons}
              className="btn-primary flex items-center gap-2 text-base"
            >
              <MapPin className="w-5 h-5" />
              Explore Salons
            </button>

            <button
              onClick={() => onOpenAIPlanner?.()}
              className="btn-ghost flex items-center gap-2 text-base"
            >
              Open AI Planner
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="glass-card rounded-2xl p-5 border border-evora-border">
              <Building2 className="w-6 h-6 text-evora-lavender mb-3" />
              <p className="text-2xl font-bold text-evora-text">150+</p>
              <p className="text-sm text-evora-muted">Partner Salons</p>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-evora-border">
              <Scissors className="w-6 h-6 text-evora-lavender mb-3" />
              <p className="text-2xl font-bold text-evora-text">50+</p>
              <p className="text-sm text-evora-muted">Service Types</p>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-evora-border">
              <Gift className="w-6 h-6 text-emerald-300 mb-3" />
              <p className="text-2xl font-bold text-evora-text">30+</p>
              <p className="text-sm text-evora-muted">Live Offers</p>
            </div>

            <div className="glass-card rounded-2xl p-5 border border-evora-border">
              <Star className="w-6 h-6 text-amber-400 fill-amber-400 mb-3" />
              <p className="text-2xl font-bold text-evora-text">4.8</p>
              <p className="text-sm text-evora-muted">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {showSalonExplorer && (
        <div id="salon-explorer">
          <SalonExplorer />
        </div>
      )}

      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="glass-card rounded-3xl p-6 border border-evora-border">
            <div className="flex items-center gap-2 mb-4">
              <Wand2 className="w-5 h-5 text-evora-lavender" />
              <h2 className="text-xl font-bold text-evora-text">
                AI Service Finder
              </h2>
            </div>

            <p className="text-sm text-evora-muted mb-5">
              Search naturally like “party makeup under ₹1500” or “haircut and
              beard trim”.
            </p>

            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-evora-muted" />

              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder='Try: "Glow facial under ₹1000"'
                className="w-full pl-12 pr-12 py-4 rounded-xl bg-evora-surface border border-evora-border text-evora-text placeholder:text-evora-subtle focus:outline-none focus:border-evora-violet/50"
              />

              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-evora-muted hover:text-evora-text"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {[
                "Party makeup under ₹1500",
                "Haircut and beard trim",
                "Glow facial before wedding",
                "Skin care under ₹1000",
              ].map((query) => (
                <button
                  key={query}
                  onClick={() => setSearchQuery(query)}
                  className="px-3 py-1.5 text-sm rounded-lg bg-evora-surface border border-evora-border text-evora-muted hover:text-evora-text hover:border-evora-violet/30"
                >
                  {query}
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-evora-violet/20 bg-evora-violet/5 p-4 flex flex-col md:flex-row md:items-center gap-3 justify-between">
              <div>
                <p className="text-sm font-semibold text-evora-text">
                  Not sure what to book?
                </p>
                <p className="text-xs text-evora-muted mt-1">
                  Open Evora AI Planner to create a complete look plan and then
                  find salons.
                </p>
              </div>

              <button
                onClick={() => onOpenAIPlanner?.()}
                className="btn-primary flex items-center justify-center gap-2 text-sm"
              >
                Open AI Planner
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeCategory === "all"
                ? "bg-evora-violet text-white"
                : "glass-card text-evora-muted hover:text-evora-text"
                }`}
            >
              All Services
            </button>

            {SERVICE_CATEGORIES.map((category) => (
              <button
                key={category.key}
                onClick={() => setActiveCategory(category.key)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeCategory === category.key
                  ? "bg-evora-violet text-white"
                  : "glass-card text-evora-muted hover:text-evora-text"
                  }`}
              >
                <span>{category.icon}</span>
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-6 h-6 text-evora-lavender" />
            <h2 className="text-xl font-bold text-evora-text">
              Recommended by Evora AI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedServices.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                selected={isSelected(service.id)}
                onToggle={() => toggleService(service)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-3 mb-6">
            <h2 className="text-xl font-bold text-evora-text">
              {searchQuery ? "Matching Services" : "Popular Services"}
            </h2>

            {searchQuery && (
              <p className="text-sm text-evora-muted">
                {filteredServices.length} found
              </p>
            )}
          </div>

          {filteredServices.length === 0 ? (
            <div className="glass-card rounded-3xl p-10 text-center border border-evora-border">
              <Search className="w-10 h-10 text-evora-lavender mx-auto mb-3" />
              <h3 className="text-xl font-bold text-evora-text mb-2">
                No matching services found
              </h3>
              <p className="text-sm text-evora-muted mb-4">
                Try another search or explore salons by location.
              </p>

              <button onClick={handleExploreSalons} className="btn-primary">
                Explore Salons
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  selected={isSelected(service.id)}
                  onToggle={() => toggleService(service)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {selectedServices.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl">
          <div className="glass-card rounded-2xl border border-evora-violet/30 p-4 flex flex-col md:flex-row md:items-center gap-3 justify-between shadow-glow-lg">
            <div>
              <p className="text-sm font-semibold text-evora-text">
                {selectedServices.length} service selected
              </p>
              <p className="text-xs text-evora-muted">
                Estimated total: ₹{totalPrice.toLocaleString()}
              </p>
            </div>

            <button onClick={handleBookSelectedPlan} className="btn-primary">
              Continue Booking
            </button>
          </div>
        </div>
      )}

      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <Gift className="w-6 h-6 text-evora-lavender" />
            <h2 className="text-xl font-bold text-evora-text">
              Offers & Combos
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {MOCK_OFFERS.map((offer) => (
              <div
                key={offer.id}
                className="glass-card rounded-2xl overflow-hidden border border-evora-border"
              >
                <div className="relative h-32">
                  <img
                    src={offer.imageUrl}
                    alt={offer.name}
                    className="w-full h-full object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-evora-card to-transparent" />

                  <span className="absolute top-2 right-2 px-2 py-1 rounded-lg bg-emerald-500 text-white text-xs font-bold">
                    {offer.discountPercentage}% OFF
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-bold text-evora-text mb-2">
                    {offer.name}
                  </h3>

                  <p className="text-xs text-evora-muted line-clamp-2 mb-3">
                    {offer.description}
                  </p>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs text-evora-subtle line-through">
                      ₹{offer.originalPrice}
                    </span>
                    <span className="text-lg font-bold text-gradient">
                      ₹{offer.discountedPrice}
                    </span>
                  </div>

                  <button className="w-full rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-300 py-2.5 text-sm font-semibold">
                    Claim Offer
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ServiceCard({
  service,
  selected,
  onToggle,
}: {
  service: Service;
  selected: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`glass-card glass-card-hover rounded-3xl overflow-hidden border ${selected ? "border-evora-violet/60" : "border-evora-border"
        }`}
    >
      <div className="relative h-40 overflow-hidden">
        <img
          src={service.imageUrl}
          alt={service.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-evora-card via-black/20 to-transparent" />

        {service.hasOffer && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-semibold">
            {service.offerDiscount}% off
          </span>
        )}

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-lg font-bold text-white">{service.name}</h3>
        </div>
      </div>

      <div className="p-5">
        <p className="text-sm text-evora-muted line-clamp-2 mb-4">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-3 text-xs text-evora-muted mb-4">
          <div className="flex items-center gap-1">
            <IndianRupee className="w-3.5 h-3.5 text-evora-lavender" />
            <span>₹{service.startingPrice}</span>
          </div>

          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            <span>{service.duration}</span>
          </div>

          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{service.rating}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-evora-muted mb-4">
          <Building2 className="w-3.5 h-3.5" />
          <span>{service.availableSalons} salons available</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {service.bestFor.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-full text-xs bg-evora-surface border border-evora-border text-evora-text-dim"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          onClick={onToggle}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all ${selected
            ? "bg-evora-violet text-white"
            : "bg-evora-violet/15 hover:bg-evora-violet/25 border border-evora-violet/25 text-evora-lavender"
            }`}
        >
          {selected ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Added to Plan
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add to Plan
            </>
          )}
        </button>
      </div>
    </div>
  );
}