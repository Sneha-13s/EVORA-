export type CrowdStatus = "Low" | "Medium" | "High";
export type AvailabilityStatus = "Available Now" | "Available Today" | "Busy";

export interface SalonExplorerItem {
  id: string;
  name: string;
  city: string;
  area: string;
  distance: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  specialists: string[];
  services: string[];
  offers: string[];
  availability: AvailabilityStatus;
  nextSlot: string;
  crowdStatus: CrowdStatus;
  startingPrice: number;
  priceRange: string;
}

export const CITY_OPTIONS = [
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Hyderabad",
  "Bhopal",
  "Pune",
];

export const SALON_EXPLORER_DATA: SalonExplorerItem[] = [
  {
    id: "salon-1",
    name: "Lumière Studio",
    city: "Bengaluru",
    area: "MG Road",
    distance: "0.8 km",
    rating: 4.9,
    reviewCount: 342,
    imageUrl:
      "https://images.pexels.com/photos/3993449/pexels-photo-3993449.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Bridal Makeup", "Hair Styling", "Skin Prep"],
    services: ["Glow Facial", "Party Makeup", "Hair Styling", "Nail Art"],
    offers: ["20% off on Glow Facial", "Free hair consultation"],
    availability: "Available Today",
    nextSlot: "Today 3:30 PM",
    crowdStatus: "Low",
    startingPrice: 799,
    priceRange: "₹799–₹2,499",
  },
  {
    id: "salon-2",
    name: "Nova Glam House",
    city: "Bengaluru",
    area: "Indiranagar",
    distance: "1.2 km",
    rating: 4.7,
    reviewCount: 218,
    imageUrl:
      "https://images.pexels.com/photos/3997989/pexels-photo-3997989.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Makeup", "Hair Spa", "Facial"],
    services: ["Party Makeup", "Hair Spa", "Waxing", "Facial"],
    offers: ["Flat ₹300 off above ₹1500"],
    availability: "Available Today",
    nextSlot: "Today 5:00 PM",
    crowdStatus: "Medium",
    startingPrice: 699,
    priceRange: "₹699–₹1,999",
  },
  {
    id: "salon-3",
    name: "Velvet & Noir",
    city: "Bengaluru",
    area: "Koramangala",
    distance: "0.4 km",
    rating: 4.8,
    reviewCount: 156,
    imageUrl:
      "https://images.pexels.com/photos/3992870/pexels-photo-3992870.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Grooming", "Hair Color", "Skin Treatment"],
    services: ["Beard Styling", "Hair Color", "Detox Facial", "Threading"],
    offers: ["Student grooming combo at ₹799"],
    availability: "Available Now",
    nextSlot: "Now",
    crowdStatus: "Low",
    startingPrice: 499,
    priceRange: "₹499–₹2,299",
  },
  {
    id: "salon-4",
    name: "The Ritual Lounge",
    city: "Mumbai",
    area: "Bandra",
    distance: "1.6 km",
    rating: 4.6,
    reviewCount: 489,
    imageUrl:
      "https://images.pexels.com/photos/3993467/pexels-photo-3993467.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Keratin", "Bridal Packages", "Beard Crafting"],
    services: ["Keratin Treatment", "Bridal Package", "Hair Spa", "Facial"],
    offers: ["25% off on Hair Spa"],
    availability: "Busy",
    nextSlot: "Tomorrow 11:00 AM",
    crowdStatus: "High",
    startingPrice: 999,
    priceRange: "₹999–₹4,999",
  },
  {
    id: "salon-5",
    name: "Aura Beauty Bar",
    city: "Delhi",
    area: "Saket",
    distance: "2.3 km",
    rating: 4.8,
    reviewCount: 301,
    imageUrl:
      "https://images.pexels.com/photos/3762629/pexels-photo-3762629.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Glow Facial", "Makeup", "Nails"],
    services: ["Glow Facial", "Nail Art", "Party Makeup", "Cleanup"],
    offers: ["Weekend glow facial at ₹719"],
    availability: "Available Today",
    nextSlot: "Today 6:15 PM",
    crowdStatus: "Medium",
    startingPrice: 599,
    priceRange: "₹599–₹2,199",
  },
  {
    id: "salon-6",
    name: "Urban Groom Studio",
    city: "Bhopal",
    area: "MP Nagar",
    distance: "1.1 km",
    rating: 4.5,
    reviewCount: 144,
    imageUrl:
      "https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Haircut", "Beard Styling", "Cleanup"],
    services: ["Haircut", "Beard Styling", "Quick Cleanup", "Hair Spa"],
    offers: ["Haircut + Beard Trim at ₹699"],
    availability: "Available Now",
    nextSlot: "Now",
    crowdStatus: "Low",
    startingPrice: 399,
    priceRange: "₹399–₹1,499",
  },
  {
    id: "salon-7",
    name: "Glow Theory",
    city: "Hyderabad",
    area: "Hitech City",
    distance: "2.0 km",
    rating: 4.7,
    reviewCount: 265,
    imageUrl:
      "https://images.pexels.com/photos/3762646/pexels-photo-3762646.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Skin Care", "Facial", "Hair Spa"],
    services: ["Detox Facial", "Glow Facial", "Hair Spa", "Waxing"],
    offers: ["Free skin consultation"],
    availability: "Available Today",
    nextSlot: "Today 4:45 PM",
    crowdStatus: "Medium",
    startingPrice: 699,
    priceRange: "₹699–₹2,099",
  },
  {
    id: "salon-8",
    name: "Prism Salon Co.",
    city: "Pune",
    area: "Koregaon Park",
    distance: "1.4 km",
    rating: 4.6,
    reviewCount: 198,
    imageUrl:
      "https://images.pexels.com/photos/3993269/pexels-photo-3993269.jpeg?auto=compress&cs=tinysrgb&w=800",
    specialists: ["Hair Color", "Nails", "Makeover"],
    services: ["Hair Coloring", "Nail Art", "Haircut", "Makeup"],
    offers: ["15% off on Hair Color"],
    availability: "Available Today",
    nextSlot: "Today 7:00 PM",
    crowdStatus: "Medium",
    startingPrice: 799,
    priceRange: "₹799–₹3,499",
  },
];