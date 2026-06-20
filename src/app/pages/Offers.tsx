import type { BookingDraft } from "../types/booking";
import {
  Gift,
  Sparkles,
  Calendar,
  IndianRupee,
  CheckCircle,
} from "lucide-react";

type OfferItem = {
  id: string;
  title: string;
  salonName: string;
  salonArea: string;
  salonCity: string;
  serviceName: string;
  duration: string;
  originalPrice: number;
  discountPercentage: number;
  badge: string;
  description: string;
};

type OffersProps = {
  onStartBooking: (draft: BookingDraft) => void;
};

const offers: OfferItem[] = [
  {
    id: "glow-facial-offer",
    title: "Weekend Glow Facial",
    salonName: "Lumière Studio",
    salonArea: "MG Road",
    salonCity: "Bengaluru",
    serviceName: "Glow Facial",
    duration: "45 mins",
    originalPrice: 1199,
    discountPercentage: 40,
    badge: "Best Deal",
    description:
      "Brightening facial with cleansing, mask and serum treatment for a fresh glow.",
  },
  {
    id: "grooming-combo",
    title: "Student Grooming Combo",
    salonName: "Urban Groom Studio",
    salonArea: "MP Nagar",
    salonCity: "Bhopal",
    serviceName: "Haircut + Beard Styling",
    duration: "60 mins",
    originalPrice: 1299,
    discountPercentage: 35,
    badge: "Student Special",
    description:
      "Haircut, beard styling and quick cleanup in one affordable combo.",
  },
  {
    id: "hair-spa-offer",
    title: "Hair Spa Therapy",
    salonName: "Nova Glam House",
    salonArea: "Indiranagar",
    salonCity: "Bengaluru",
    serviceName: "Hair Spa",
    duration: "1 hr",
    originalPrice: 999,
    discountPercentage: 30,
    badge: "Limited Time",
    description:
      "Deep conditioning hair spa with massage and steam treatment.",
  },
  {
    id: "party-makeup-offer",
    title: "Party Ready Makeup",
    salonName: "Aura Beauty Bar",
    salonArea: "Saket",
    salonCity: "Delhi",
    serviceName: "Party Makeup",
    duration: "1 hr",
    originalPrice: 1899,
    discountPercentage: 25,
    badge: "Popular",
    description:
      "Clean base, eye makeup and styling finish for party and event looks.",
  },
];

export default function Offers({ onStartBooking }: OffersProps) {
  const handleBookOffer = (offer: OfferItem) => {
    const discountAmount = Math.round(
      (offer.originalPrice * offer.discountPercentage) / 100
    );

    const finalAmount = offer.originalPrice - discountAmount;

    const draft: BookingDraft = {
      source: "services",
      salonName: offer.salonName,
      salonArea: offer.salonArea,
      salonCity: offer.salonCity,
      services: [
        {
          id: offer.id,
          name: offer.serviceName,
          price: offer.originalPrice,
          duration: offer.duration,
        },
      ],
      originalAmount: offer.originalPrice,
      discountPercentage: offer.discountPercentage,
      discountAmount,
      finalAmount,
    };

    onStartBooking(draft);
  };

  return (
    <div className="w-full">
      <section
        className="relative overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-9 mb-7"
        style={{
          background:
            "linear-gradient(135deg, rgba(91,33,182,0.36), rgba(139,92,246,0.13), rgba(217,70,239,0.07))",
          border: "1px solid rgba(139,92,246,0.22)",
          boxShadow: "0 0 55px rgba(109,40,217,0.14)",
        }}
      >
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <Gift size={18} className="text-purple-300" />
            <span className="text-[10px] uppercase tracking-[0.22em] text-purple-200">
              Evora Offers
            </span>
          </div>

          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Offers and salon deals
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base text-purple-200/60 leading-7">
            Pick an offer, book your slot, and Evora will generate the final
            bill with discount applied.
          </p>
        </div>
      </section>

      <section>
        <div className="flex items-center gap-2 mb-5">
          <Sparkles size={20} className="text-purple-400" />
          <h3 className="text-xl font-semibold text-white">
            Available Offers
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {offers.map((offer) => {
            const discountAmount = Math.round(
              (offer.originalPrice * offer.discountPercentage) / 100
            );
            const finalAmount = offer.originalPrice - discountAmount;

            return (
              <div
                key={offer.id}
                className="rounded-[24px] overflow-hidden"
                style={{
                  background: "rgba(255,255,255,0.045)",
                  border: "1px solid rgba(167,139,250,0.14)",
                }}
              >
                <div
                  className="h-32 p-4 flex flex-col justify-between"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(139,92,246,0.35), rgba(217,70,239,0.16))",
                  }}
                >
                  <span className="w-fit rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.16em] bg-emerald-500/20 border border-emerald-300/25 text-emerald-200">
                    {offer.badge}
                  </span>

                  <div>
                    <p className="text-3xl font-semibold text-white">
                      {offer.discountPercentage}% OFF
                    </p>
                    <p className="text-xs text-purple-100/70">
                      Save ₹{discountAmount}
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <h4
                    className="text-lg text-white mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {offer.title}
                  </h4>

                  <p className="text-sm text-purple-200/50 leading-6 mb-4">
                    {offer.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <InfoLine label="Salon" value={offer.salonName} />
                    <InfoLine
                      label="Location"
                      value={`${offer.salonArea}, ${offer.salonCity}`}
                    />
                    <InfoLine label="Service" value={offer.serviceName} />
                    <InfoLine label="Duration" value={offer.duration} />
                  </div>

                  <div className="rounded-2xl bg-black/20 border border-purple-400/15 p-4 mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-purple-200/45">
                        Original
                      </span>
                      <span className="text-sm text-purple-200/50 line-through">
                        ₹{offer.originalPrice}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm text-purple-200/55">
                        Final Price
                      </span>
                      <span className="text-xl font-semibold text-purple-200">
                        ₹{finalAmount}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleBookOffer(offer)}
                    className="w-full rounded-full px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-medium flex items-center justify-center gap-2"
                  >
                    <Calendar size={16} />
                    Book with Offer
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function InfoLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-xs text-purple-200/40">{label}</span>
      <span className="text-xs text-purple-100 text-right">{value}</span>
    </div>
  );
}