import { useState } from "react";
import { Camera, Palette, Scissors, Sparkles, User, Wand2 } from "lucide-react";

type PreviewTab = "hairColor" | "hairstyle" | "beard" | "makeup";

const previewOptions = {
  hairColor: ["Chocolate Brown", "Caramel Balayage", "Burgundy Tint", "Ash Brown"],
  hairstyle: ["Soft Layers", "Wolf Cut", "Sleek Ponytail", "Clean Bob"],
  beard: ["Light Stubble", "Sharp Boxed Beard", "Clean Shave", "Royal Stubble"],
  makeup: ["Soft Nude Glam", "Dewy Party Look", "Minimal Glow", "Bold Evening Look"],
};

const tabConfig = [
  {
    id: "hairColor" as PreviewTab,
    label: "Hair Color",
    icon: Palette,
  },
  {
    id: "hairstyle" as PreviewTab,
    label: "Hairstyle",
    icon: Scissors,
  },
  {
    id: "beard" as PreviewTab,
    label: "Beard",
    icon: User,
  },
  {
    id: "makeup" as PreviewTab,
    label: "Makeup",
    icon: Sparkles,
  },
];

export function ARMirrorPreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>("hairColor");
  const [selectedLook, setSelectedLook] = useState("Caramel Balayage");

  const currentOptions = previewOptions[activeTab];

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <Camera className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              AR Mirror Preview
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Try looks before booking
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Preview hairstyle, hair color, beard style and makeup looks before selecting a salon.
          This is a demo preview; real AR can be connected later.
        </p>

        <div className="flex flex-wrap gap-2">
          {tabConfig.map((tab) => {
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setSelectedLook(previewOptions[tab.id][0]);
                }}
                className={`flex items-center gap-2 text-xs px-4 py-2 rounded-full border transition-all ${
                  activeTab === tab.id
                    ? "bg-evora-violet text-white border-evora-violet"
                    : "border-evora-border text-evora-muted hover:text-evora-text hover:border-evora-violet/40"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        <div className="lg:col-span-2 glass-card rounded-3xl p-5 border border-evora-border">
          <div className="aspect-[3/4] rounded-3xl bg-evora-deep border border-evora-border overflow-hidden flex items-center justify-center relative">
            <div className="absolute inset-0 bg-glow-violet opacity-60" />

            <div className="relative z-10 text-center px-6">
              <div className="w-20 h-20 rounded-full bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center mx-auto mb-4">
                <Camera className="w-10 h-10 text-evora-lavender" />
              </div>

              <p className="text-xs text-evora-muted mb-2">Live Preview Demo</p>

              <h3 className="text-2xl font-bold text-evora-text">
                {selectedLook}
              </h3>

              <p className="text-sm text-evora-muted mt-3">
                Your selected look will be previewed here using AR mirror.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 glass-card rounded-3xl p-5 border border-evora-border">
          <div className="flex items-center gap-2 mb-5">
            <Wand2 className="w-5 h-5 text-evora-lavender" />
            <h3 className="text-xl font-bold text-evora-text">
              Choose {tabConfig.find((tab) => tab.id === activeTab)?.label}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {currentOptions.map((option) => (
              <button
                key={option}
                onClick={() => setSelectedLook(option)}
                className={`text-left rounded-2xl p-4 border transition-all ${
                  selectedLook === option
                    ? "bg-evora-violet/15 border-evora-violet/40"
                    : "border-evora-border hover:border-evora-violet/30"
                }`}
              >
                <p className="text-sm font-bold text-evora-text">{option}</p>
                <p className="text-xs text-evora-muted mt-1">
                  Tap to apply this look in preview.
                </p>
              </button>
            ))}
          </div>

          <div className="mt-6 glass-card rounded-2xl p-4 border border-evora-violet/20 bg-evora-violet/5">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-evora-lavender mt-0.5" />
              <p className="text-sm text-evora-text-dim leading-relaxed">
                Evora AI selected{" "}
                <span className="text-evora-lavender font-semibold">
                  {selectedLook}
                </span>{" "}
                as your current preview. You can later connect real camera-based AR here.
              </p>
            </div>
          </div>

          <button className="btn-primary mt-5 w-full flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4" />
            Save This Preview
          </button>
        </div>
      </div>
    </div>
  );
}