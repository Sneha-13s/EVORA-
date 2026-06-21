import { useMemo, useState } from "react";
import {
  BarChart2,
  Calendar,
  Check,
  Gift,
  Plus,
  Scissors,
  Store,
  Trash2,
  User,
  X,
} from "lucide-react";

type OwnerWorkspaceProps = {
  activeNav: string;
};

type SalonService = {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: string;
};

type BookingRequest = {
  id: string;
  customer: string;
  service: string;
  date: string;
  time: string;
  status: "Pending" | "Confirmed" | "Rejected";
};

type SalonOffer = {
  id: string;
  title: string;
  discount: string;
  validTill: string;
};

type CustomerRequest = {
  id: string;
  customer: string;
  need: string;
  budget: string;
  status: "New" | "Contacted" | "Rejected";
};

type SalonProfile = {
  salonName: string;
  ownerName: string;
  city: string;
  area: string;
  phone: string;
  openingHours: string;
  description: string;
};

const defaultServices: SalonService[] = [
  {
    id: "service-1",
    name: "Haircut & Styling",
    category: "Hair",
    price: 499,
    duration: "45 min",
  },
  {
    id: "service-2",
    name: "Facial Glow Treatment",
    category: "Skincare",
    price: 1299,
    duration: "60 min",
  },
];

const defaultBookings: BookingRequest[] = [
  {
    id: "booking-1",
    customer: "Sneha",
    service: "Haircut & Styling",
    date: "Today",
    time: "4:30 PM",
    status: "Pending",
  },
  {
    id: "booking-2",
    customer: "Aarav",
    service: "Beard Grooming",
    date: "Tomorrow",
    time: "11:00 AM",
    status: "Pending",
  },
];

const defaultOffers: SalonOffer[] = [
  {
    id: "offer-1",
    title: "New Customer Glow Offer",
    discount: "20% OFF",
    validTill: "This Week",
  },
];

const defaultRequests: CustomerRequest[] = [
  {
    id: "request-1",
    customer: "Riya",
    need: "Bridal makeup package comparison",
    budget: "₹5000 - ₹8000",
    status: "New",
  },
  {
    id: "request-2",
    customer: "Kabir",
    need: "Haircut + beard styling combo",
    budget: "Under ₹1000",
    status: "New",
  },
];

const defaultProfile: SalonProfile = {
  salonName: "Evora Partner Salon",
  ownerName: "Salon Owner",
  city: "Bhopal",
  area: "MP Nagar",
  phone: "+91 98765 43210",
  openingHours: "10:00 AM - 8:00 PM",
  description:
    "Premium unisex salon offering hair, skincare, grooming and event styling services.",
};

function loadFromStorage<T>(key: string, fallback: T): T {
  const stored = localStorage.getItem(key);

  if (!stored) return fallback;

  try {
    return JSON.parse(stored) as T;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

export default function OwnerWorkspace({ activeNav }: OwnerWorkspaceProps) {
  const [services, setServices] = useState<SalonService[]>(() =>
    loadFromStorage("evoraOwnerServices", defaultServices)
  );

  const [bookings, setBookings] = useState<BookingRequest[]>(() =>
    loadFromStorage("evoraOwnerBookings", defaultBookings)
  );

  const [offers, setOffers] = useState<SalonOffer[]>(() =>
    loadFromStorage("evoraOwnerOffers", defaultOffers)
  );

  const [requests, setRequests] = useState<CustomerRequest[]>(() =>
    loadFromStorage("evoraOwnerRequests", defaultRequests)
  );

  const [profile, setProfile] = useState<SalonProfile>(() =>
    loadFromStorage("evoraOwnerProfile", defaultProfile)
  );

  const updateServices = (next: SalonService[]) => {
    setServices(next);
    saveToStorage("evoraOwnerServices", next);
  };

  const updateBookings = (next: BookingRequest[]) => {
    setBookings(next);
    saveToStorage("evoraOwnerBookings", next);
  };

  const updateOffers = (next: SalonOffer[]) => {
    setOffers(next);
    saveToStorage("evoraOwnerOffers", next);
  };

  const updateRequests = (next: CustomerRequest[]) => {
    setRequests(next);
    saveToStorage("evoraOwnerRequests", next);
  };

  const updateProfile = (next: SalonProfile) => {
    setProfile(next);
    saveToStorage("evoraOwnerProfile", next);
  };

  if (activeNav === "Services") {
    return <ManageServices services={services} updateServices={updateServices} />;
  }

  if (activeNav === "Book") {
    return <BookingRequests bookings={bookings} updateBookings={updateBookings} />;
  }

  if (activeNav === "Offers") {
    return <ManageOffers offers={offers} updateOffers={updateOffers} />;
  }

  if (activeNav === "Profile") {
    return <SalonProfileEditor profile={profile} updateProfile={updateProfile} />;
  }

  if (activeNav === "Analytics") {
    return (
      <OwnerAnalytics
        services={services}
        bookings={bookings}
        offers={offers}
        requests={requests}
      />
    );
  }

  if (activeNav === "Requests") {
    return <CustomerRequests requests={requests} updateRequests={updateRequests} />;
  }

  return (
    <OwnerAnalytics
      services={services}
      bookings={bookings}
      offers={offers}
      requests={requests}
    />
  );
}

function SectionCard({
  title,
  subtitle,
  icon,
  children,
}: {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      className="rounded-[28px] p-6 sm:p-8"
      style={{
        background:
          "linear-gradient(135deg, rgba(91,33,182,0.28), rgba(139,92,246,0.10), rgba(217,70,239,0.06))",
        border: "1px solid rgba(167,139,250,0.16)",
      }}
    >
      <div className="flex items-start gap-4 mb-7">
        <div className="h-12 w-12 rounded-2xl bg-purple-600/20 border border-purple-400/20 flex items-center justify-center text-purple-200">
          {icon}
        </div>

        <div>
          <h2
            className="text-2xl sm:text-3xl text-white"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {title}
          </h2>
          <p className="mt-2 text-sm text-purple-200/55 leading-6">
            {subtitle}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}

function ManageServices({
  services,
  updateServices,
}: {
  services: SalonService[];
  updateServices: (services: SalonService[]) => void;
}) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [duration, setDuration] = useState("");

  function addService() {
    if (!name || !category || !price || !duration) {
      alert("Please fill all service details");
      return;
    }

    const newService: SalonService = {
      id: `service-${Date.now()}`,
      name,
      category,
      price: Number(price),
      duration,
    };

    updateServices([newService, ...services]);
    setName("");
    setCategory("");
    setPrice("");
    setDuration("");
  }

  function deleteService(id: string) {
    updateServices(services.filter((service) => service.id !== id));
  }

  return (
    <SectionCard
      title="Manage Services"
      subtitle="Add and manage salon services with category, price and duration."
      icon={<Scissors size={22} />}
    >
      <div className="grid sm:grid-cols-2 gap-3 mb-6">
        <Input value={name} onChange={setName} placeholder="Service name" />
        <Input value={category} onChange={setCategory} placeholder="Category" />
        <Input value={price} onChange={setPrice} placeholder="Price" type="number" />
        <Input value={duration} onChange={setDuration} placeholder="Duration" />

        <button
          onClick={addService}
          className="sm:col-span-2 rounded-2xl py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-medium flex items-center justify-center gap-2"
        >
          <Plus size={17} />
          Add Service
        </button>
      </div>

      <div className="grid gap-3">
        {services.map((service) => (
          <div
            key={service.id}
            className="rounded-2xl p-4 flex items-center justify-between gap-4"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(167,139,250,0.14)",
            }}
          >
            <div>
              <h3 className="text-white font-medium">{service.name}</h3>
              <p className="text-xs text-purple-200/50 mt-1">
                {service.category} · ₹{service.price} · {service.duration}
              </p>
            </div>

            <button
              onClick={() => deleteService(service.id)}
              className="h-9 w-9 rounded-full bg-red-500/10 text-red-300 flex items-center justify-center"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function BookingRequests({
  bookings,
  updateBookings,
}: {
  bookings: BookingRequest[];
  updateBookings: (bookings: BookingRequest[]) => void;
}) {
  function changeStatus(id: string, status: BookingRequest["status"]) {
    updateBookings(
      bookings.map((booking) =>
        booking.id === id ? { ...booking, status } : booking
      )
    );
  }

  return (
    <SectionCard
      title="Booking Requests"
      subtitle="Confirm or reject appointment requests from customers."
      icon={<Calendar size={22} />}
    >
      <div className="grid gap-3">
        {bookings.map((booking) => (
          <div
            key={booking.id}
            className="rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(167,139,250,0.14)",
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-white font-medium">{booking.customer}</h3>
                <p className="text-xs text-purple-200/50 mt-1">
                  {booking.service} · {booking.date} · {booking.time}
                </p>
              </div>

              <span className="text-xs px-3 py-1 rounded-full bg-purple-400/10 text-purple-200 w-fit">
                {booking.status}
              </span>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => changeStatus(booking.id, "Confirmed")}
                className="rounded-full px-4 py-2 bg-emerald-500/15 text-emerald-300 text-xs flex items-center gap-2"
              >
                <Check size={14} />
                Confirm
              </button>

              <button
                onClick={() => changeStatus(booking.id, "Rejected")}
                className="rounded-full px-4 py-2 bg-red-500/15 text-red-300 text-xs flex items-center gap-2"
              >
                <X size={14} />
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function ManageOffers({
  offers,
  updateOffers,
}: {
  offers: SalonOffer[];
  updateOffers: (offers: SalonOffer[]) => void;
}) {
  const [title, setTitle] = useState("");
  const [discount, setDiscount] = useState("");
  const [validTill, setValidTill] = useState("");

  function addOffer() {
    if (!title || !discount || !validTill) {
      alert("Please fill all offer details");
      return;
    }

    const newOffer: SalonOffer = {
      id: `offer-${Date.now()}`,
      title,
      discount,
      validTill,
    };

    updateOffers([newOffer, ...offers]);
    setTitle("");
    setDiscount("");
    setValidTill("");
  }

  function deleteOffer(id: string) {
    updateOffers(offers.filter((offer) => offer.id !== id));
  }

  return (
    <SectionCard
      title="Create Offers"
      subtitle="Create discounts, festive deals and combo offers for customers."
      icon={<Gift size={22} />}
    >
      <div className="grid sm:grid-cols-3 gap-3 mb-6">
        <Input value={title} onChange={setTitle} placeholder="Offer title" />
        <Input value={discount} onChange={setDiscount} placeholder="Discount" />
        <Input value={validTill} onChange={setValidTill} placeholder="Valid till" />

        <button
          onClick={addOffer}
          className="sm:col-span-3 rounded-2xl py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-medium flex items-center justify-center gap-2"
        >
          <Plus size={17} />
          Create Offer
        </button>
      </div>

      <div className="grid gap-3">
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="rounded-2xl p-4 flex items-center justify-between gap-4"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(167,139,250,0.14)",
            }}
          >
            <div>
              <h3 className="text-white font-medium">{offer.title}</h3>
              <p className="text-xs text-purple-200/50 mt-1">
                {offer.discount} · Valid: {offer.validTill}
              </p>
            </div>

            <button
              onClick={() => deleteOffer(offer.id)}
              className="h-9 w-9 rounded-full bg-red-500/10 text-red-300 flex items-center justify-center"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function SalonProfileEditor({
  profile,
  updateProfile,
}: {
  profile: SalonProfile;
  updateProfile: (profile: SalonProfile) => void;
}) {
  const [form, setForm] = useState(profile);

  function updateField(key: keyof SalonProfile, value: string) {
    setForm({ ...form, [key]: value });
  }

  function saveProfile() {
    updateProfile(form);
    alert("Salon profile saved");
  }

  return (
    <SectionCard
      title="Salon Profile"
      subtitle="Update your salon details shown to customers."
      icon={<Store size={22} />}
    >
      <div className="grid sm:grid-cols-2 gap-3">
        <Input
          value={form.salonName}
          onChange={(value) => updateField("salonName", value)}
          placeholder="Salon name"
        />
        <Input
          value={form.ownerName}
          onChange={(value) => updateField("ownerName", value)}
          placeholder="Owner name"
        />
        <Input
          value={form.city}
          onChange={(value) => updateField("city", value)}
          placeholder="City"
        />
        <Input
          value={form.area}
          onChange={(value) => updateField("area", value)}
          placeholder="Area"
        />
        <Input
          value={form.phone}
          onChange={(value) => updateField("phone", value)}
          placeholder="Phone"
        />
        <Input
          value={form.openingHours}
          onChange={(value) => updateField("openingHours", value)}
          placeholder="Opening hours"
        />

        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Salon description"
          className="sm:col-span-2 rounded-2xl px-4 py-3 outline-none text-white placeholder:text-purple-200/35 min-h-[110px]"
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(139,92,246,0.2)",
          }}
        />

        <button
          onClick={saveProfile}
          className="sm:col-span-2 rounded-2xl py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-white text-sm font-medium"
        >
          Save Profile
        </button>
      </div>
    </SectionCard>
  );
}

function OwnerAnalytics({
  services,
  bookings,
  offers,
  requests,
}: {
  services: SalonService[];
  bookings: BookingRequest[];
  offers: SalonOffer[];
  requests: CustomerRequest[];
}) {
  const stats = useMemo(() => {
    const confirmed = bookings.filter(
      (booking) => booking.status === "Confirmed"
    ).length;

    const pending = bookings.filter(
      (booking) => booking.status === "Pending"
    ).length;

    return [
      {
        label: "Total Services",
        value: services.length,
        icon: <Scissors size={20} />,
      },
      {
        label: "Confirmed Bookings",
        value: confirmed,
        icon: <Calendar size={20} />,
      },
      {
        label: "Pending Bookings",
        value: pending,
        icon: <BarChart2 size={20} />,
      },
      {
        label: "Active Offers",
        value: offers.length,
        icon: <Gift size={20} />,
      },
      {
        label: "Customer Requests",
        value: requests.length,
        icon: <User size={20} />,
      },
    ];
  }, [services, bookings, offers, requests]);

  return (
    <SectionCard
      title="Salon Analytics"
      subtitle="Track your salon activity and performance summary."
      icon={<BarChart2 size={22} />}
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl p-5"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(167,139,250,0.14)",
            }}
          >
            <div className="h-10 w-10 rounded-full bg-purple-400/10 text-purple-200 flex items-center justify-center mb-4">
              {stat.icon}
            </div>

            <h3 className="text-3xl text-white">{stat.value}</h3>
            <p className="text-xs text-purple-200/50 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function CustomerRequests({
  requests,
  updateRequests,
}: {
  requests: CustomerRequest[];
  updateRequests: (requests: CustomerRequest[]) => void;
}) {
  function changeStatus(id: string, status: CustomerRequest["status"]) {
    updateRequests(
      requests.map((request) =>
        request.id === id ? { ...request, status } : request
      )
    );
  }

  return (
    <SectionCard
      title="Customer Requests"
      subtitle="Manage customer interest and service enquiries."
      icon={<User size={22} />}
    >
      <div className="grid gap-3">
        {requests.map((request) => (
          <div
            key={request.id}
            className="rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.055)",
              border: "1px solid rgba(167,139,250,0.14)",
            }}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h3 className="text-white font-medium">{request.customer}</h3>
                <p className="text-xs text-purple-200/50 mt-1">
                  {request.need} · {request.budget}
                </p>
              </div>

              <span className="text-xs px-3 py-1 rounded-full bg-purple-400/10 text-purple-200 w-fit">
                {request.status}
              </span>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => changeStatus(request.id, "Contacted")}
                className="rounded-full px-4 py-2 bg-emerald-500/15 text-emerald-300 text-xs"
              >
                Mark Contacted
              </button>

              <button
                onClick={() => changeStatus(request.id, "Rejected")}
                className="rounded-full px-4 py-2 bg-red-500/15 text-red-300 text-xs"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

function Input({
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="rounded-2xl px-4 py-3 outline-none text-white placeholder:text-purple-200/35"
      style={{
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(139,92,246,0.2)",
      }}
    />
  );
}