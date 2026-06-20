import { useState } from "react";
import {
  Wallet,
  IndianRupee,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Calendar,
} from "lucide-react";

type BudgetPlan = {
  name: string;
  cost: number;
  type: "essential" | "premium" | "optional";
};

const SERVICES: BudgetPlan[] = [
  { name: "Haircut / Hair Trim", cost: 500, type: "essential" },
  { name: "Basic Facial", cost: 900, type: "essential" },
  { name: "Beard Grooming", cost: 400, type: "essential" },
  { name: "Party Makeup", cost: 1500, type: "premium" },
  { name: "Hair Spa", cost: 1200, type: "premium" },
  { name: "Manicure / Pedicure", cost: 800, type: "optional" },
  { name: "Hair Color", cost: 2200, type: "premium" },
  { name: "Bridal / Event Styling", cost: 2800, type: "premium" },
];

function getSuggestedPlan(budget: number) {
  let remaining = budget;
  const selected: BudgetPlan[] = [];

  const sorted = [...SERVICES].sort((a, b) => {
    const priority = { essential: 1, premium: 2, optional: 3 };
    return priority[a.type] - priority[b.type] || a.cost - b.cost;
  });

  for (const service of sorted) {
    if (service.cost <= remaining) {
      selected.push(service);
      remaining -= service.cost;
    }
  }

  return { selected, remaining };
}

export function BeautyBudgetPlanner() {
  const [budget, setBudget] = useState(2500);
  const { selected, remaining } = getSuggestedPlan(budget);

  const totalUsed = selected.reduce((sum, item) => sum + item.cost, 0);
  const usagePercent = Math.min((totalUsed / budget) * 100, 100);

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <Wallet className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              Beauty Budget Planner
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Plan your beauty budget smartly
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Set your budget and Evora will suggest which salon services fit best
          within your spending limit.
        </p>

        <div className="glass-card rounded-2xl p-5 border border-evora-border">
          <div className="flex items-center justify-between mb-4">
            <label className="text-sm font-semibold text-evora-text">
              Monthly Budget
            </label>

            <div className="flex items-center gap-1 text-2xl font-bold text-evora-text">
              <IndianRupee className="w-5 h-5 text-evora-lavender" />
              {budget}
            </div>
          </div>

          <input
            type="range"
            min="500"
            max="7000"
            step="100"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-[#7c3aed]"
          />

          <div className="flex justify-between text-xs text-evora-muted mt-2">
            <span>₹500</span>
            <span>₹7000</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="glass-card rounded-3xl p-5 border border-evora-border">
          <p className="text-xs text-evora-muted mb-1">Budget Used</p>
          <h3 className="text-3xl font-bold text-evora-text">₹{totalUsed}</h3>

          <div className="h-2 rounded-full bg-evora-border overflow-hidden mt-4">
            <div
              className="h-full rounded-full bg-gradient-to-r from-evora-violet to-evora-lavender"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-evora-border">
          <p className="text-xs text-evora-muted mb-1">Remaining</p>
          <h3 className="text-3xl font-bold text-evora-text">₹{remaining}</h3>
          <p className="text-sm text-evora-muted mt-3">
            You can save this or use it for add-on services.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-5 border border-evora-border">
          <p className="text-xs text-evora-muted mb-1">Services Possible</p>
          <h3 className="text-3xl font-bold text-evora-text">
            {selected.length}
          </h3>
          <p className="text-sm text-evora-muted mt-3">
            Based on your current budget limit.
          </p>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-6 border border-evora-border">
        <div className="flex items-center gap-2 mb-5">
          <Calendar className="w-5 h-5 text-evora-lavender" />
          <h3 className="text-xl font-bold text-evora-text">
            Suggested Service Plan
          </h3>
        </div>

        {selected.length === 0 ? (
          <div className="text-center py-8">
            <AlertCircle className="w-10 h-10 text-evora-lavender mx-auto mb-3" />
            <h4 className="text-lg font-bold text-evora-text mb-2">
              Budget too low
            </h4>
            <p className="text-sm text-evora-muted">
              Increase your budget to get service suggestions.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {selected.map((service) => (
              <div
                key={service.name}
                className="rounded-2xl border border-evora-border bg-evora-surface/60 p-4 flex items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-emerald-400 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-evora-text">
                      {service.name}
                    </p>
                    <p className="text-xs text-evora-muted capitalize mt-1">
                      {service.type} service
                    </p>
                  </div>
                </div>

                <p className="text-sm font-bold text-evora-lavender">
                  ₹{service.cost}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="glass-card rounded-3xl p-5 border border-evora-violet/20 bg-evora-violet/5">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-evora-lavender mt-0.5" />
          <p className="text-sm text-evora-text-dim leading-relaxed">
            Evora recommends starting with essential services first, then adding
            premium services only if your budget allows.
          </p>
        </div>
      </div>
    </div>
  );
}