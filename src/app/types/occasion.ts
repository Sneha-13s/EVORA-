export type OccasionKey =
  | "wedding"
  | "party"
  | "date"
  | "interview"
  | "festival"
  | "photoshoot"
  | "office"
  | "casual"
  | "custom";

export type VibeTag = "Elegant" | "Clean" | "Bold" | "Glam" | "Minimal";
export type Gender = "female" | "male" | "neutral";
export type SalonBadge = "Best Match" | "Cheapest" | "Nearest";

export interface Occasion {
  key: OccasionKey;
  label: string;
  icon: string;
  description: string;
}

export interface LookSuggestion {
  id: string;
  name: string;
  imageUrl: string;
  hairstyle: string;
  makeup?: string;
  beard?: string;
  skinPrep: string;
  vibe: VibeTag;
  estimatedTime: string;
  estimatedCost: string;
  aiMatchScore: number;
  occasionFit: OccasionKey[];
}

export interface Salon {
  id: string;
  name: string;
  distance: string;
  rating: number;
  reviewCount: number;
  availableSlot: string;
  services: string[];
  estimatedPrice: string;
  matchPercentage: number;
  badge?: SalonBadge;
  imageUrl: string;
  address: string;
}

export type FlowStep =
  | "occasion"
  | "looks"
  | "look-preview"
  | "location"
  | "salons"
  | "summary";