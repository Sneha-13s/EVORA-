import { useState } from "react";
import {
  TrendingUp,
  MapPin,
  Scissors,
  Palette,
  Sparkles,
  User,
} from "lucide-react";

type TrendType = "hair" | "beard" | "makeup" | "color";

type Trend = {
  city: string;
  category: string;
  name: string;
  change: number;
  type: TrendType;
  imageUrl: string;
};

const TRENDS: Trend[] = [
  {
    city: "Bengaluru",
    category: "Haircut",
    name: "Butterfly Layers",
    change: 31,
    type: "hair",
    imageUrl:
      "https://images.pexels.com/photos/3993314/pexels-photo-3993314.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Bengaluru",
    category: "Makeup",
    name: "Soft Nude Glam",
    change: 24,
    type: "makeup",
    imageUrl:
      "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Bengaluru",
    category: "Beard",
    name: "Sharp Boxed Beard",
    change: 18,
    type: "beard",
    imageUrl:
      "https://images.pexels.com/photos/1805600/pexels-photo-1805600.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Mumbai",
    category: "Hair Color",
    name: "Caramel Balayage",
    change: 29,
    type: "color",
    imageUrl:
      "https://images.pexels.com/photos/3992874/pexels-photo-3992874.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Mumbai",
    category: "Makeup",
    name: "Dewy Party Look",
    change: 26,
    type: "makeup",
    imageUrl:
      "https://images.pexels.com/photos/3373722/pexels-photo-3373722.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Delhi",
    category: "Haircut",
    name: "Wolf Cut",
    change: 27,
    type: "hair",
    imageUrl:
      "https://images.pexels.com/photos/3993323/pexels-photo-3993323.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Delhi",
    category: "Beard",
    name: "Royal Stubble",
    change: 21,
    type: "beard",
    imageUrl:
      "https://images.pexels.com/photos/1319461/pexels-photo-1319461.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    city: "Pune",
    category: "Hair",
    name: "Clean Bob Cut",
    change: 19,
    type: "hair",
    imageUrl:
      "https://images.pexels.com/photos/3993447/pexels-photo-3993447.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

const cities = ["Bengaluru", "Mumbai", "Delhi", "Pune"];

const iconMap = {
  hair: Scissors,
  beard: User,
  makeup: Sparkles,
  color: Palette,
};

export function HyperlocalTrends() {
  const [city, setCity] = useState("Bengaluru");

  const filteredTrends = TRENDS.filter((trend) => trend.city === city);

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              Hyperlocal Trends
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Trending styles in your city
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Select your city and see what hairstyles, makeup looks, beard styles,
          and hair colors are trending around you.
        </p>

        <div className="glass-card rounded-2xl p-4 border border-evora-border">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="w-4 h-4 text-evora-lavender" />
            <span className="text-sm font-semibold text-evora-text">
              Choose City
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {cities.map((item) => (
              <button
                key={item}
                onClick={() => setCity(item)}
                className={`text-xs px-4 py-2 rounded-full border transition-all ${
                  city === item
                    ? "bg-evora-violet text-white border-evora-violet"
                    : "border-evora-border text-evora-muted hover:text-evora-text hover:border-evora-violet/40"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredTrends.map((trend) => {
          const Icon = iconMap[trend.type];

          return (
            <div
              key={`${trend.city}-${trend.name}`}
              className="glass-card glass-card-hover rounded-3xl overflow-hidden border border-evora-border"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={trend.imageUrl}
                  alt={trend.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-evora-card via-black/20 to-transparent" />

                <div className="absolute top-3 left-3">
                  <div className="w-10 h-10 rounded-2xl bg-black/45 backdrop-blur-md border border-white/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-evora-lavender" />
                  </div>
                </div>

                <div className="absolute top-3 right-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/25 text-emerald-300 font-semibold backdrop-blur-md">
                    +{trend.change}%
                  </span>
                </div>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider mb-1">
                    {trend.category}
                  </p>
                  <h3 className="text-xl font-bold text-white drop-shadow-lg">
                    {trend.name}
                  </h3>
                </div>
              </div>

              <div className="p-5">
                <p className="text-sm text-evora-muted leading-relaxed">
                  This style is gaining popularity in{" "}
                  <span className="text-evora-lavender font-semibold">
                    {trend.city}
                  </span>
                  . Good option for users who want a current and city-relevant
                  look.
                </p>

                <div className="mt-5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-evora-muted">
                      Trend growth
                    </span>
                    <span className="text-xs text-evora-lavender font-semibold">
                      {trend.change}%
                    </span>
                  </div>

                  <div className="h-2 rounded-full bg-evora-border overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-evora-violet to-evora-lavender"
                      style={{ width: `${Math.min(trend.change * 2, 100)}%` }}
                    />
                  </div>
                </div>

                <button className="btn-ghost mt-5 w-full text-sm">
                  Use this trend
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTrends.length === 0 && (
        <div className="glass-card rounded-3xl p-8 text-center border border-evora-border">
          <Sparkles className="w-10 h-10 text-evora-lavender mx-auto mb-3" />
          <h3 className="text-xl font-bold text-evora-text mb-2">
            No trends found
          </h3>
          <p className="text-sm text-evora-muted">
            Try selecting another city.
          </p>
        </div>
      )}
    </div>
  );
}