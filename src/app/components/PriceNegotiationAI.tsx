import { useState } from "react";
import {
  Scale,
  IndianRupee,
  TrendingDown,
  Sparkles,
  CheckCircle,
  BarChart3,
} from "lucide-react";

type ServicePrice = {
  service: string;
  averagePrice: number;
  suggestedMin: number;
  suggestedMax: number;
  salonPrices: {
    salon: string;
    price: number;
  }[];
};

const PRICE_DATA: ServicePrice[] = [
  {
    service: "Party Makeup",
    averagePrice: 1800,
    suggestedMin: 1400,
    suggestedMax: 1700,
    salonPrices: [
      { salon: "Lumière Studio", price: 2400 },
      { salon: "Nova Glam House", price: 1500 },
      { salon: "Velvet & Noir", price: 1900 },
      { salon: "The Ritual Lounge", price: 2100 },
    ],
  },
  {
    service: "Haircut",
    averagePrice: 650,
    suggestedMin: 450,
    suggestedMax: 600,
    salonPrices: [
      { salon: "Lumière Studio", price: 800 },
      { salon: "Nova Glam House", price: 500 },
      { salon: "Velvet & Noir", price: 700 },
      { salon: "The Ritual Lounge", price: 600 },
    ],
  },
  {
    service: "Facial",
    averagePrice: 1100,
    suggestedMin: 850,
    suggestedMax: 1000,
    salonPrices: [
      { salon: "Lumière Studio", price: 1400 },
      { salon: "Nova Glam House", price: 900 },
      { salon: "Velvet & Noir", price: 1200 },
      { salon: "The Ritual Lounge", price: 1000 },
    ],
  },
  {
    service: "Hair Spa",
    averagePrice: 1300,
    suggestedMin: 1000,
    suggestedMax: 1200,
    salonPrices: [
      { salon: "Lumière Studio", price: 1600 },
      { salon: "Nova Glam House", price: 1100 },
      { salon: "Velvet & Noir", price: 1400 },
      { salon: "The Ritual Lounge", price: 1200 },
    ],
  },
];

export function PriceNegotiationAI() {
  const [selectedService, setSelectedService] = useState("Party Makeup");

  const data =
    PRICE_DATA.find((item) => item.service === selectedService) ?? PRICE_DATA[0];

  const cheapest = [...data.salonPrices].sort((a, b) => a.price - b.price)[0];
  const maxPrice = Math.max(...data.salonPrices.map((item) => item.price));

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <Scale className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              Price Negotiation AI
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Know the fair price before booking
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Select a service and Evora will compare salon prices, show average
          price, and suggest a fair price range.
        </p>

        <div className="glass-card rounded-2xl p-4 border border-evora-border">
          <p className="text-sm font-semibold text-evora-text mb-3">
            Choose Service
          </p>

          <div className="flex flex-wrap gap-2">
            {PRICE_DATA.map((item) => (
              <button
                key={item.service}
                onClick={() => setSelectedService(item.service)}
                className={`text-xs px-4 py-2 rounded-full border transition-all ${
                  selectedService === item.service
                    ? "bg-evora-violet text-white border-evora-violet"
                    : "border-evora-border text-evora-muted hover:text-evora-text hover:border-evora-violet/40"
                }`}
              >
                {item.service}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="glass-card rounded-3xl p-5 border border-evora-border">
          <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
            <IndianRupee className="w-5 h-5 text-evora-lavender" />
          </div>
          <p className="text-xs text-evora-muted mb-1">Average Market Price</p>
          <h3 className="text-3xl font-bold text-evora-text">
            ₹{data.averagePrice}
          </h3>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-evora-border">
          <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
            <TrendingDown className="w-5 h-5 text-evora-lavender" />
          </div>
          <p className="text-xs text-evora-muted mb-1">Suggested Fair Range</p>
          <h3 className="text-3xl font-bold text-evora-text">
            ₹{data.suggestedMin}–₹{data.suggestedMax}
          </h3>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-evora-border">
          <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
            <CheckCircle className="w-5 h-5 text-emerald-400" />
          </div>
          <p className="text-xs text-evora-muted mb-1">Best Value Salon</p>
          <h3 className="text-xl font-bold text-evora-text">{cheapest.salon}</h3>
          <p className="text-sm text-evora-lavender mt-1">₹{cheapest.price}</p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6 border border-evora-border">
        <div className="flex items-center gap-2 mb-5">
          <BarChart3 className="w-5 h-5 text-evora-lavender" />
          <h3 className="text-xl font-bold text-evora-text">
            Salon Price Comparison
          </h3>
        </div>

        <div className="space-y-4">
          {data.salonPrices.map((item) => {
            const width = Math.max((item.price / maxPrice) * 100, 10);
            const isBest = item.salon === cheapest.salon;

            return (
              <div key={item.salon}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-sm font-semibold text-evora-text">
                      {item.salon}
                    </p>
                    {isBest && (
                      <p className="text-xs text-emerald-300">Best value</p>
                    )}
                  </div>

                  <p className="text-sm font-bold text-evora-lavender">
                    ₹{item.price}
                  </p>
                </div>

                <div className="h-2 rounded-full bg-evora-border overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      isBest
                        ? "bg-emerald-400"
                        : "bg-gradient-to-r from-evora-violet to-evora-lavender"
                    }`}
                    style={{ width: `${width}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 border border-evora-violet/20 bg-evora-violet/5">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-evora-lavender mt-0.5" />
          <p className="text-sm text-evora-text-dim leading-relaxed">
            Evora suggests asking for a price around{" "}
            <span className="text-evora-lavender font-semibold">
              ₹{data.suggestedMin}–₹{data.suggestedMax}
            </span>{" "}
            for {data.service}. This keeps your booking fair and budget-friendly.
          </p>
        </div>
      </div>
    </div>
  );
}