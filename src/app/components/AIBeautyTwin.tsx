import { useState } from "react";
import { Camera, Upload, Sparkles, ScanFace, Scissors, User } from "lucide-react";

type Gender = "female" | "male" | "neutral";

interface AIBeautyTwinProps {
  gender?: Gender;
}

export function AIBeautyTwin({ gender = "neutral" }: AIBeautyTwinProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analyzed, setAnalyzed] = useState(false);

  const result =
    gender === "male"
      ? {
          faceShape: "Oval",
          style: "Clean taper haircut + light stubble",
          skin: "Oil-control face wash + lightweight moisturizer",
          recommendation: "Premium grooming look with natural finish",
        }
      : gender === "female"
      ? {
          faceShape: "Heart",
          style: "Soft layers + glossy natural makeup",
          skin: "Hydrating serum + sunscreen base",
          recommendation: "Elegant beauty look with soft glam finish",
        }
      : {
          faceShape: "Oval",
          style: "Balanced haircut + natural skin prep",
          skin: "Gentle cleanser + moisturizer",
          recommendation: "Neutral smart style suitable for daily look",
        };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImagePreview(URL.createObjectURL(file));
    setAnalyzed(false);
  };

  return (
    <div className="w-full space-y-6">
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-evora-border">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-evora-violet/15 border border-evora-violet/25 flex items-center justify-center">
            <ScanFace className="w-6 h-6 text-evora-lavender" />
          </div>

          <div>
            <p className="text-xs text-evora-lavender font-semibold uppercase tracking-wider">
              AI Beauty Twin
            </p>
            <h2 className="text-2xl md:text-3xl font-bold text-evora-text">
              Face & Style Analysis
            </h2>
          </div>
        </div>

        <p className="text-evora-muted text-sm mb-6 max-w-2xl">
          Upload your photo and Evora AI will suggest hairstyle, grooming, skin prep,
          and personalized beauty recommendations.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-5 border border-evora-border">
            <div className="aspect-[4/3] rounded-2xl bg-evora-deep border border-evora-border overflow-hidden flex items-center justify-center mb-5">
              {imagePreview ? (
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="text-center">
                  <Camera className="w-12 h-12 text-evora-muted mx-auto mb-3" />
                  <p className="text-evora-muted text-sm">Upload your photo</p>
                </div>
              )}
            </div>

            <label className="btn-primary w-full flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" />
              Upload Photo
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>

            {imagePreview && (
              <button
                onClick={() => setAnalyzed(true)}
                className="btn-ghost w-full mt-3 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                Analyze My Look
              </button>
            )}
          </div>

          <div className="glass-card rounded-2xl p-5 border border-evora-border">
            {!analyzed ? (
              <div className="h-full min-h-[280px] flex items-center justify-center text-center">
                <div>
                  <Sparkles className="w-10 h-10 text-evora-lavender mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-evora-text mb-2">
                    AI result will appear here
                  </h3>
                  <p className="text-sm text-evora-muted">
                    Upload image and click analyze.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-evora-muted mb-1">Face Shape</p>
                  <h3 className="text-xl font-bold text-evora-text">
                    {result.faceShape}
                  </h3>
                </div>

                <div className="border-t border-evora-border" />

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-evora-violet/15 flex items-center justify-center">
                    <Scissors className="w-4 h-4 text-evora-lavender" />
                  </div>
                  <div>
                    <p className="text-xs text-evora-muted mb-1">Style Suggestion</p>
                    <p className="text-sm text-evora-text">{result.style}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-evora-violet/15 flex items-center justify-center">
                    <User className="w-4 h-4 text-evora-lavender" />
                  </div>
                  <div>
                    <p className="text-xs text-evora-muted mb-1">Skin Prep</p>
                    <p className="text-sm text-evora-text">{result.skin}</p>
                  </div>
                </div>

                <div className="bg-evora-violet/10 rounded-2xl p-4 border border-evora-violet/20">
                  <p className="text-sm text-evora-text-dim">
                    <span className="text-evora-lavender font-semibold">
                      Evora AI says:
                    </span>{" "}
                    {result.recommendation}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}