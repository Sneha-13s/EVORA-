import { useState } from "react";
import type { BookingDraft } from "../types/booking";
import {
    Calendar,
    Clock,
    MapPin,
    Sparkles,
    CheckCircle,
    FileText,
} from "lucide-react";

type BookingProps = {
    bookingDraft?: BookingDraft | null;
    onExploreSalons: () => void;
};

type Receipt = {
    receiptId: string;
    date: string;
    time: string;
    createdAt: string;
};

const timeSlots = [
    "10:00 AM",
    "11:30 AM",
    "01:00 PM",
    "02:30 PM",
    "04:00 PM",
    "05:30 PM",
    "07:00 PM",
];

export default function Booking({
    bookingDraft = null,
    onExploreSalons,
}: BookingProps) {
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedTime, setSelectedTime] = useState("");
    const [receipt, setReceipt] = useState<Receipt | null>(null);

    const today = new Date().toISOString().split("T")[0];

    if (!bookingDraft) {
        return (
            <section
                className="rounded-[28px] p-8 sm:p-10 text-center"
                style={{
                    background: "rgba(255,255,255,0.045)",
                    border: "1px solid rgba(167,139,250,0.14)",
                }}
            >
                <div className="mx-auto mb-5 h-14 w-14 rounded-2xl bg-purple-600/20 border border-purple-400/20 flex items-center justify-center">
                    <Calendar size={24} className="text-purple-300" />
                </div>

                <h2
                    className="text-2xl sm:text-3xl text-white mb-3"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                >
                    Select a salon first
                </h2>

                <p className="text-sm text-purple-200/50 max-w-md mx-auto leading-7">
                    Booking ke liye pehle AI Planner ya Services page se salon/service
                    select karo. Uske baad final bill yahan show hoga.
                </p>

                <button
                    onClick={onExploreSalons}
                    className="mt-6 rounded-full px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-medium"
                >
                    Explore Salons
                </button>
            </section>
        );
    }

    const handleConfirmBooking = () => {
        if (!selectedDate || !selectedTime) return;

        const newReceipt = {
            receiptId: `EV-${Date.now().toString().slice(-6)}`,
            salonName: bookingDraft.salonName,
            salonArea: bookingDraft.salonArea,
            salonCity: bookingDraft.salonCity,
            services: bookingDraft.services,
            date: selectedDate,
            time: selectedTime,
            originalAmount: bookingDraft.originalAmount,
            discountPercentage: bookingDraft.discountPercentage,
            discountAmount: bookingDraft.discountAmount,
            finalAmount: bookingDraft.finalAmount,
            paymentStatus: "Pay at Salon" as const,
            createdAt: new Date().toLocaleString(),
        };

        const oldReceipts = JSON.parse(
            localStorage.getItem("evoraBookingReceipts") || "[]"
        );

        localStorage.setItem(
            "evoraBookingReceipts",
            JSON.stringify([newReceipt, ...oldReceipts])
        );

        setReceipt({
            receiptId: newReceipt.receiptId,
            date: newReceipt.date,
            time: newReceipt.time,
            createdAt: newReceipt.createdAt,
        });
    };
    return (
        <div className="w-full">
            <section
                className="relative overflow-hidden rounded-[28px] p-5 sm:p-7 lg:p-9 mb-7"
                style={{
                    background:
                        "linear-gradient(135deg, rgba(91,33,182,0.36), rgba(139,92,246,0.13), rgba(217,70,239,0.07))",
                    border: "1px solid rgba(139,92,246,0.22)",
                    boxShadow: "0 0 55px rgba(109,40,217,0.14)",
                }}
            >
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <Calendar size={18} className="text-purple-300" />
                        <span className="text-[10px] uppercase tracking-[0.22em] text-purple-200">
                            Smart Booking
                        </span>
                    </div>

                    <h2
                        className="text-3xl sm:text-4xl lg:text-5xl font-light leading-tight"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                        Confirm your booking
                    </h2>

                    <p className="mt-4 max-w-xl text-sm sm:text-base text-purple-200/60 leading-7">
                        Salon and services selected hain. Date-time choose karo, offer apply
                        hoga, aur final receipt generate hogi.
                    </p>
                </div>
            </section>

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_370px] gap-6">
                <section className="space-y-6">
                    <div
                        className="rounded-[24px] p-5 sm:p-6"
                        style={{
                            background: "rgba(255,255,255,0.045)",
                            border: "1px solid rgba(167,139,250,0.14)",
                        }}
                    >
                        <div className="flex items-center gap-2 mb-5">
                            <Sparkles size={20} className="text-purple-300" />
                            <h3 className="text-xl font-semibold text-white">
                                Selected Plan
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InfoBox
                                title="Salon"
                                value={bookingDraft.salonName}
                                subtitle={`${bookingDraft.salonArea}, ${bookingDraft.salonCity}`}
                            />

                            <InfoBox
                                title="Source"
                                value={bookingDraft.source}
                                subtitle="Booking started from here"
                            />

                            <InfoBox
                                title="Original Amount"
                                value={`₹${bookingDraft.originalAmount.toLocaleString()}`}
                                subtitle="Before discount"
                            />

                            <InfoBox
                                title="Offer Applied"
                                value={`${bookingDraft.discountPercentage}% OFF`}
                                subtitle={`You save ₹${bookingDraft.discountAmount.toLocaleString()}`}
                            />
                        </div>

                        <div className="mt-6">
                            <h4 className="text-white font-medium mb-3">
                                Selected Services
                            </h4>

                            <div className="space-y-3">
                                {bookingDraft.services.map((service) => (
                                    <div
                                        key={service.id}
                                        className="flex items-center justify-between gap-4 rounded-2xl p-4"
                                        style={{
                                            background: "rgba(255,255,255,0.035)",
                                            border: "1px solid rgba(167,139,250,0.12)",
                                        }}
                                    >
                                        <div>
                                            <p className="text-sm text-white">{service.name}</p>
                                            <p className="text-xs text-purple-200/45 mt-1">
                                                {service.duration}
                                            </p>
                                        </div>

                                        <p className="text-sm text-purple-100">₹{service.price}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div
                        className="rounded-[24px] p-5 sm:p-6"
                        style={{
                            background: "rgba(255,255,255,0.045)",
                            border: "1px solid rgba(167,139,250,0.14)",
                        }}
                    >
                        <div className="flex items-center gap-2 mb-5">
                            <Clock size={20} className="text-purple-300" />
                            <h3 className="text-xl font-semibold text-white">
                                Select Date & Time
                            </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-[250px_1fr] gap-5">
                            <div>
                                <label className="block text-sm text-purple-200/60 mb-2">
                                    Appointment Date
                                </label>

                                <input
                                    type="date"
                                    min={today}
                                    value={selectedDate}
                                    onChange={(e) => setSelectedDate(e.target.value)}
                                    className="w-full rounded-2xl bg-white/[0.04] border border-purple-400/20 px-4 py-3 text-white outline-none focus:border-purple-300/45"
                                />
                            </div>

                            <div>
                                <label className="block text-sm text-purple-200/60 mb-2">
                                    Available Time Slots
                                </label>

                                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                    {timeSlots.map((slot) => (
                                        <button
                                            key={slot}
                                            onClick={() => setSelectedTime(slot)}
                                            className="rounded-2xl px-4 py-3 text-sm transition"
                                            style={{
                                                background:
                                                    selectedTime === slot
                                                        ? "rgba(124,58,237,0.3)"
                                                        : "rgba(255,255,255,0.035)",
                                                border:
                                                    selectedTime === slot
                                                        ? "1px solid rgba(196,181,253,0.35)"
                                                        : "1px solid rgba(167,139,250,0.12)",
                                                color:
                                                    selectedTime === slot
                                                        ? "#f0eeff"
                                                        : "rgba(216,180,254,0.65)",
                                            }}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {receipt && (
                        <div
                            className="rounded-[24px] p-5 sm:p-6"
                            style={{
                                background: "rgba(16,185,129,0.08)",
                                border: "1px solid rgba(110,231,183,0.2)",
                            }}
                        >
                            <div className="flex items-center gap-2 mb-5">
                                <FileText size={20} className="text-emerald-300" />
                                <h3 className="text-xl font-semibold text-white">
                                    Final Receipt / Bill
                                </h3>
                            </div>

                            <div className="rounded-2xl bg-black/20 border border-emerald-300/15 p-5">
                                <ReceiptRow label="Receipt ID" value={receipt.receiptId} />
                                <ReceiptRow label="Salon" value={bookingDraft.salonName} />
                                <ReceiptRow
                                    label="Location"
                                    value={`${bookingDraft.salonArea}, ${bookingDraft.salonCity}`}
                                />
                                <ReceiptRow label="Date" value={receipt.date} />
                                <ReceiptRow label="Time" value={receipt.time} />
                                <ReceiptRow label="Payment" value="Pay at Salon" />

                                <div className="my-5 h-px bg-emerald-300/15" />

                                <ReceiptRow
                                    label="Original Amount"
                                    value={`₹${bookingDraft.originalAmount.toLocaleString()}`}
                                />
                                <ReceiptRow
                                    label={`Discount (${bookingDraft.discountPercentage}%)`}
                                    value={`- ₹${bookingDraft.discountAmount.toLocaleString()}`}
                                />

                                <div className="flex items-center justify-between mt-4">
                                    <span className="text-sm text-emerald-100/70">
                                        Final Amount
                                    </span>
                                    <span className="text-2xl font-semibold text-emerald-100">
                                        ₹{bookingDraft.finalAmount.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </section>

                <aside
                    className="rounded-[24px] p-5 sm:p-6 h-fit xl:sticky xl:top-6"
                    style={{
                        background: "rgba(255,255,255,0.055)",
                        border: "1px solid rgba(167,139,250,0.16)",
                    }}
                >
                    <div className="flex items-center gap-2 mb-5">
                        <MapPin size={20} className="text-purple-300" />
                        <h3 className="text-xl font-semibold text-white">
                            Amount Summary
                        </h3>
                    </div>

                    <SummaryRow label="Salon" value={bookingDraft.salonName} />
                    <SummaryRow
                        label="Location"
                        value={`${bookingDraft.salonArea}, ${bookingDraft.salonCity}`}
                    />
                    <SummaryRow label="Date" value={selectedDate || "Select date"} />
                    <SummaryRow label="Time" value={selectedTime || "Select time"} />

                    <div className="my-5 h-px bg-purple-400/15" />

                    <SummaryRow
                        label="Original"
                        value={`₹${bookingDraft.originalAmount.toLocaleString()}`}
                    />
                    <SummaryRow
                        label={`Discount ${bookingDraft.discountPercentage}%`}
                        value={`- ₹${bookingDraft.discountAmount.toLocaleString()}`}
                    />

                    <div className="flex items-center justify-between mt-5">
                        <span className="text-sm text-purple-200/55">Final Amount</span>
                        <span className="text-2xl font-semibold text-purple-200">
                            ₹{bookingDraft.finalAmount.toLocaleString()}
                        </span>
                    </div>

                    <button
                        onClick={handleConfirmBooking}
                        disabled={!selectedDate || !selectedTime}
                        className="mt-6 w-full rounded-full px-5 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-sm font-medium disabled:opacity-45 disabled:cursor-not-allowed"
                    >
                        Confirm Booking
                    </button>

                    <p className="mt-4 text-xs text-purple-200/45 leading-6 text-center">
                        Receipt profile me save karenge next step me.
                    </p>
                </aside>
            </div>
        </div>
    );
}

function InfoBox({
    title,
    value,
    subtitle,
}: {
    title: string;
    value: string;
    subtitle: string;
}) {
    return (
        <div
            className="rounded-2xl p-4"
            style={{
                background: "rgba(255,255,255,0.035)",
                border: "1px solid rgba(167,139,250,0.12)",
            }}
        >
            <p className="text-xs uppercase tracking-[0.16em] text-purple-200/45">
                {title}
            </p>
            <p className="text-white font-medium mt-2 capitalize">{value}</p>
            <p className="text-sm text-purple-200/45 mt-1">{subtitle}</p>
        </div>
    );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-start justify-between gap-4 mb-3">
            <span className="text-sm text-purple-200/45">{label}</span>
            <span className="text-sm text-purple-100 text-right">{value}</span>
        </div>
    );
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-start justify-between gap-4 mb-3">
            <span className="text-sm text-emerald-100/55">{label}</span>
            <span className="text-sm text-emerald-50 text-right">{value}</span>
        </div>
    );
}