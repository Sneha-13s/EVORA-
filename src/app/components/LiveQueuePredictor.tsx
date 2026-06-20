import { useState } from "react";
import { Clock, Users, Calendar, Timer, Zap, Sun } from "lucide-react";
import { MOCK_SALONS } from "../data/occasionData";

type QueueStatus = {
  salonId: string;
  currentWait: number;
  crowdLevel: "Low" | "Medium" | "High";
  nextSlot: string;
  bestTime: string;
  urgency: "Relaxed" | "Moderate" | "Busy";
};

const QUEUE_DATA: QueueStatus[] = [
  {
    salonId: "salon-1",
    currentWait: 18,
    crowdLevel: "Medium",
    nextSlot: "Today 3:30 PM",
    bestTime: "4:30 PM",
    urgency: "Moderate",
  },
  {
    salonId: "salon-2",
    currentWait: 8,
    crowdLevel: "Low",
    nextSlot: "Today 5:00 PM",
    bestTime: "Now",
    urgency: "Relaxed",
  },
  {
    salonId: "salon-3",
    currentWait: 35,
    crowdLevel: "High",
    nextSlot: "Tomorrow 10:00 AM",
    bestTime: "Tomorrow Morning",
    urgency: "Busy",
  },
  {
    salonId: "salon-4",
    currentWait: 22,
    crowdLevel: "Medium",
    nextSlot: "Today 7:00 PM",
    bestTime: "6:30 PM",
    urgency: "Moderate",
  },
];

function getCrowdStyle(level: QueueStatus["crowdLevel"]) {
  if (level === "Low") {
    return "text-emerald-300 bg-emerald-500/10 border-emerald-500/20";
  }

  if (level === "Medium") {
    return "text-amber-300 bg-amber-500/10 border-amber-500/20";
  }

  return "text-rose-300 bg-rose-500/10 border-rose-500/20";
}

export function LiveQueuePredictor() {
  const [selectedSalonId, setSelectedSalonId] = useState("salon-1");

  const selectedSalon =
    MOCK_SALONS.find((salon) => salon.id === selectedSalonId) ?? MOCK_SALONS[0];

  const queue =
    QUEUE_DATA.find((item) => item.salonId === selectedSalonId) ?? QUEUE_DATA[0];

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <Timer className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              Live Queue Predictor
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Check wait time before visiting
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Choose a salon and Evora will estimate the current crowd, waiting time,
          next available slot and best time to visit.
        </p>

        <div className="glass-card rounded-2xl p-4 border border-evora-border">
          <p className="text-sm font-semibold text-evora-text mb-3">
            Select Salon
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {MOCK_SALONS.map((salon) => (
              <button
                key={salon.id}
                onClick={() => setSelectedSalonId(salon.id)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  selectedSalonId === salon.id
                    ? "bg-evora-violet/15 border-evora-violet/40"
                    : "border-evora-border hover:border-evora-violet/30"
                }`}
              >
                <p className="text-sm font-bold text-evora-text">{salon.name}</p>
                <p className="text-xs text-evora-muted mt-1">{salon.address}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 glass-card rounded-3xl overflow-hidden border border-evora-border">
          <div className="h-52 overflow-hidden">
            <img
              src={selectedSalon.imageUrl}
              alt={selectedSalon.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5">
            <h3 className="text-xl font-bold text-evora-text">
              {selectedSalon.name}
            </h3>
            <p className="text-sm text-evora-muted mt-1">
              {selectedSalon.address}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {selectedSalon.services.slice(0, 4).map((service) => (
                <span
                  key={service}
                  className="text-xs px-2 py-1 rounded-full bg-evora-surface border border-evora-border text-evora-muted"
                >
                  {service}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="glass-card rounded-3xl p-5 border border-evora-border">
            <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
              <Clock className="w-5 h-5 text-evora-lavender" />
            </div>
            <p className="text-xs text-evora-muted mb-1">Current Wait</p>
            <h3 className="text-3xl font-bold text-evora-text">
              {queue.currentWait} min
            </h3>
          </div>

          <div className="glass-card rounded-3xl p-5 border border-evora-border">
            <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
              <Users className="w-5 h-5 text-evora-lavender" />
            </div>
            <p className="text-xs text-evora-muted mb-2">Crowd Level</p>
            <span
              className={`inline-flex px-3 py-1 rounded-full border text-sm font-semibold ${getCrowdStyle(
                queue.crowdLevel
              )}`}
            >
              {queue.crowdLevel}
            </span>
          </div>

          <div className="glass-card rounded-3xl p-5 border border-evora-border">
            <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
              <Calendar className="w-5 h-5 text-evora-lavender" />
            </div>
            <p className="text-xs text-evora-muted mb-1">Next Slot</p>
            <h3 className="text-lg font-bold text-evora-text">
              {queue.nextSlot}
            </h3>
          </div>

          <div className="glass-card rounded-3xl p-5 border border-evora-border">
            <div className="w-10 h-10 rounded-2xl bg-evora-violet/15 flex items-center justify-center mb-4">
              <Sun className="w-5 h-5 text-evora-lavender" />
            </div>
            <p className="text-xs text-evora-muted mb-1">Best Time to Visit</p>
            <h3 className="text-lg font-bold text-evora-text">
              {queue.bestTime}
            </h3>
          </div>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-5 border border-evora-violet/20 bg-evora-violet/5">
        <div className="flex items-start gap-3">
          <Zap className="w-5 h-5 text-evora-lavender mt-0.5" />
          <p className="text-sm text-evora-text-dim leading-relaxed">
            Evora suggests visiting{" "}
            <span className="text-evora-lavender font-semibold">
              {selectedSalon.name}
            </span>{" "}
            around{" "}
            <span className="text-evora-lavender font-semibold">
              {queue.bestTime}
            </span>{" "}
            to avoid long waiting time.
          </p>
        </div>
      </div>
    </div>
  );
}