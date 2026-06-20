import type { Service, Offer, ServiceCategory } from "../types/service";

export const SERVICE_CATEGORIES: {
  key: ServiceCategory;
  label: string;
  icon: string;
}[] = [
  { key: "hair-styling", label: "Hair & Styling", icon: "✂️" },
  { key: "skin-glow", label: "Skin & Glow", icon: "✨" },
  { key: "makeup", label: "Makeup", icon: "💄" },
  { key: "grooming", label: "Grooming", icon: "🧔" },
  { key: "nails", label: "Nails", icon: "💅" },
  { key: "spa-relax", label: "Spa & Relax", icon: "💆" },
  { key: "bridal-occasion", label: "Bridal / Occasion", icon: "👰" },
  { key: "combos", label: "Combos", icon: "🎁" },
];

export const MOCK_SERVICES: Service[] = [
  {
    id: "glow-facial",
    name: "Glow Facial",
    category: "skin-glow",
    description: "Deep cleansing facial with brightening treatment.",
    imageUrl:
      "https://images.pexels.com/photos/3762629/pexels-photo-3762629.jpeg?auto=compress&cs=tinysrgb&w=800",
    startingPrice: 899,
    duration: "45 mins",
    suitableFor: "all",
    availableSalons: 48,
    rating: 4.8,
    bestFor: ["Parties", "Weddings", "Date Night"],
    hasOffer: true,
    offerDiscount: 20,
  },
  {
    id: "haircut-styling",
    name: "Haircut & Styling",
    category: "hair-styling",
    description: "Professional haircut with blow dry and styling finish.",
    imageUrl:
      "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800",
    startingPrice: 599,
    duration: "45 mins",
    suitableFor: "all",
    availableSalons: 72,
    rating: 4.9,
    bestFor: ["Everyday", "Interviews", "Events"],
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "makeup",
    description: "Full glam makeup look with clean base and styling finish.",
    imageUrl:
      "https://images.pexels.com/photos/3373736/pexels-photo-3373736.jpeg?auto=compress&cs=tinysrgb&w=800",
    startingPrice: 1499,
    duration: "1 hr",
    suitableFor: "female",
    availableSalons: 35,
    rating: 4.7,
    bestFor: ["Parties", "Night Out", "Celebrations"],
    hasOffer: true,
    offerDiscount: 15,
  },
  {
    id: "beard-styling",
    name: "Beard Styling",
    category: "grooming",
    description: "Expert beard trim with shaping and styling.",
    imageUrl:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800",
    startingPrice: 399,
    duration: "30 mins",
    suitableFor: "male",
    availableSalons: 54,
    rating: 4.8,
    bestFor: ["Everyday", "Grooming", "Events"],
  },
  {
    id: "hair-spa",
    name: "Hair Spa",
    category: "spa-relax",
    description: "Deep conditioning hair spa with massage and steam.",
    imageUrl:
      "https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=800",
    startingPrice: 799,
    duration: "1 hr",
    suitableFor: "all",
    availableSalons: 41,
    rating: 4.6,
    bestFor: ["Self Care", "Hair Treatment", "Relaxation"],
    hasOffer: true,
    offerDiscount: 25,
  },
  {
    id: "quick-cleanup",
    name: "Quick Cleanup",
    category: "skin-glow",
    description: "Express cleanup with cleansing, scrub and mask.",
    imageUrl:
      "https://images.pexels.com/photos/3762646/pexels-photo-3762646.jpeg?auto=compress&cs=tinysrgb&w=800",
    startingPrice: 499,
    duration: "30 mins",
    suitableFor: "all",
    availableSalons: 68,
    rating: 4.4,
    bestFor: ["Quick Fix", "Everyday Glow", "Budget Friendly"],
  },
];

export const MOCK_OFFERS: Offer[] = [
  {
    id: "student-grooming",
    name: "Student Grooming Combo",
    description: "Haircut, beard trim and quick cleanup at budget price.",
    originalPrice: 1299,
    discountedPrice: 799,
    discountPercentage: 38,
    validUntil: "2026-12-31",
    servicesIncluded: ["Haircut", "Beard Trim", "Quick Cleanup"],
    imageUrl:
      "https://images.pexels.com/photos/3785104/pexels-photo-3785104.jpeg?auto=compress&cs=tinysrgb&w=800",
    badge: "Student Special",
  },
  {
    id: "weekend-glow",
    name: "Weekend Glow Facial",
    description: "Signature glow facial treatment for a fresh look.",
    originalPrice: 1199,
    discountedPrice: 719,
    discountPercentage: 40,
    validUntil: "2026-12-31",
    servicesIncluded: ["Glow Facial", "Face Mask", "Serum Treatment"],
    imageUrl:
      "https://images.pexels.com/photos/3762629/pexels-photo-3762629.jpeg?auto=compress&cs=tinysrgb&w=800",
    badge: "Weekend Offer",
  },
];