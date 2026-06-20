export type ServiceCategory =
  | "hair-styling"
  | "skin-glow"
  | "makeup"
  | "grooming"
  | "nails"
  | "spa-relax"
  | "bridal-occasion"
  | "combos";

export type GenderSuitability = "all" | "female" | "male" | "non-binary";

export interface Service {
  id: string;
  name: string;
  category: ServiceCategory;
  description: string;
  imageUrl: string;
  startingPrice: number;
  duration: string;
  suitableFor: GenderSuitability;
  availableSalons: number;
  rating: number;
  bestFor: string[];
  hasOffer?: boolean;
  offerDiscount?: number;
}

export interface Offer {
  id: string;
  name: string;
  description: string;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  validUntil: string;
  servicesIncluded: string[];
  imageUrl: string;
  badge?: string;
}

export interface SelectedService {
  service: Service;
  quantity: number;
}