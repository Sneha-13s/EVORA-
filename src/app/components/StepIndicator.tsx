import React from "react";
import type { FlowStep } from "../types/occasion";

interface StepIndicatorProps {
  currentStep: FlowStep;
}

const STEPS: { key: FlowStep; label: string; short: string }[] = [
  { key: "occasion", label: "Occasion", short: "01" },
  { key: "looks", label: "AI Looks", short: "02" },
  { key: "look-preview", label: "Preview", short: "03" },
  { key: "location", label: "Location", short: "04" },
  { key: "salons", label: "Salons", short: "05" },
  { key: "summary", label: "Summary", short: "06" },
];

const STEP_ORDER: FlowStep[] = ["occasion", "looks", "look-preview", "location", "salons", "summary"];

export function StepIndicator({ currentStep }: StepIndicatorProps) {
  const currentIdx = STEP_ORDER.indexOf(currentStep);

  return (
    <div className="flex items-center justify-center gap-1 flex-wrap mb-10">
      {STEPS.map((step, idx) => {
        const isActive = step.key === currentStep;
        const isDone = idx < currentIdx;

        return (
          <React.Fragment key={step.key}>
            <div className="flex flex-col items-center gap-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isActive
                    ? "bg-evora-violet text-white shadow-glow-sm"
                    : isDone
                    ? "bg-evora-violet/30 text-evora-lavender"
                    : "bg-evora-border text-evora-muted"
                }`}
              >
                {isDone ? (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  step.short
                )}
              </div>

              <span
                className={`text-xs font-medium hidden sm:block transition-colors ${
                  isActive ? "text-evora-lavender" : isDone ? "text-evora-muted" : "text-evora-subtle"
                }`}
              >
                {step.label}
              </span>
            </div>

            {idx < STEPS.length - 1 && (
              <div
                className={`w-8 md:w-12 h-px mb-4 transition-all duration-500 ${
                  idx < currentIdx ? "bg-evora-violet/50" : "bg-evora-border"
                }`}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}