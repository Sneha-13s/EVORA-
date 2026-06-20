export type BookingSource = "ai-planner" | "services" | "salon";

export type BookingServiceItem = {
  id: string;
  name: string;
  price: number;
  duration: string;
};

export type BookingDraft = {
  source: BookingSource;

  salonName: string;
  salonArea: string;
  salonCity: string;

  services: BookingServiceItem[];

  originalAmount: number;
  discountPercentage: number;
  discountAmount: number;
  finalAmount: number;
};

export type BookingReceipt = {
  receiptId: string;

  salonName: string;
  salonArea: string;
  salonCity: string;

  services: BookingServiceItem[];

  date: string;
  time: string;

  originalAmount: number;
  discountPercentage: number;
  discountAmount: number;
  finalAmount: number;

  paymentStatus: "Pay at Salon" | "Paid";
  createdAt: string;
};