import { useState } from "react";
import { FileText, User, Trash2 } from "lucide-react";

type ReceiptService = {
  id: string;
  name: string;
  price: number;
  duration: string;
};

type SavedReceipt = {
  receiptId: string;
  salonName: string;
  salonArea: string;
  salonCity: string;
  services: ReceiptService[];
  date: string;
  time: string;
  originalAmount: number;
  discountPercentage: number;
  discountAmount: number;
  finalAmount: number;
  paymentStatus: "Pay at Salon" | "Paid";
  createdAt: string;
};

export default function Profile() {
  const user = JSON.parse(localStorage.getItem("evoraUser") || "{}");
  const identity = localStorage.getItem("evoraIdentity") || "Prefer not to say";

  const [receipts, setReceipts] = useState<SavedReceipt[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("evoraBookingReceipts") || "[]");
    } catch {
      return [];
    }
  });

  const userName = user?.name || "User";
  const userEmail = user?.email || "Not added";

  const clearHistory = () => {
    localStorage.removeItem("evoraBookingReceipts");
    setReceipts([]);
  };

  return (
    <div className="w-full">
      <section
        className="rounded-[28px] p-6 sm:p-8 mb-7"
        style={{
          background: "rgba(255,255,255,0.045)",
          border: "1px solid rgba(167,139,250,0.14)",
        }}
      >
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-purple-600/25 border border-purple-400/25 flex items-center justify-center">
            <User size={24} className="text-purple-200" />
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl text-white">
              {userName}
            </h2>
            <p className="text-sm text-purple-200/45">{userEmail}</p>
            <p className="text-xs text-purple-200/35 mt-1">{identity}</p>
          </div>
        </div>
      </section>

      <section
        className="rounded-[28px] p-6 sm:p-8"
        style={{
          background: "rgba(255,255,255,0.045)",
          border: "1px solid rgba(167,139,250,0.14)",
        }}
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2">
            <FileText size={20} className="text-purple-300" />
            <h3 className="text-xl font-semibold text-white">
              Booking Receipts
            </h3>
          </div>

          {receipts.length > 0 && (
            <button
              onClick={clearHistory}
              className="text-xs text-red-300 border border-red-400/20 rounded-full px-3 py-2 hover:bg-red-500/10 flex items-center gap-2"
            >
              <Trash2 size={14} />
              Clear
            </button>
          )}
        </div>

        {receipts.length === 0 ? (
          <div className="text-center py-12">
            <FileText size={34} className="mx-auto text-purple-300 mb-4" />
            <h4 className="text-lg text-white mb-2">No receipts yet</h4>
            <p className="text-sm text-purple-200/45">
              Booking confirm karne ke baad receipt yahan show hogi.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {receipts.map((receipt) => (
              <div
                key={receipt.receiptId}
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(255,255,255,0.035)",
                  border: "1px solid rgba(167,139,250,0.12)",
                }}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-purple-200/40">
                      Receipt ID
                    </p>
                    <h4 className="text-lg font-semibold text-white mt-1">
                      {receipt.receiptId}
                    </h4>
                  </div>

                  <span className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-3 py-1 rounded-full">
                    {receipt.paymentStatus}
                  </span>
                </div>

                <ReceiptRow label="Salon" value={receipt.salonName} />
                <ReceiptRow
                  label="Location"
                  value={`${receipt.salonArea}, ${receipt.salonCity}`}
                />
                <ReceiptRow label="Date" value={receipt.date} />
                <ReceiptRow label="Time" value={receipt.time} />

                <div className="my-4 h-px bg-purple-400/15" />

                <p className="text-sm text-purple-200/50 mb-3">
                  Services
                </p>

                <div className="space-y-2 mb-4">
                  {receipt.services.map((service) => (
                    <div
                      key={service.id}
                      className="flex items-center justify-between gap-4"
                    >
                      <div>
                        <p className="text-sm text-white">{service.name}</p>
                        <p className="text-xs text-purple-200/40">
                          {service.duration}
                        </p>
                      </div>

                      <p className="text-sm text-purple-100">
                        ₹{service.price}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="my-4 h-px bg-purple-400/15" />

                <ReceiptRow
                  label="Original Amount"
                  value={`₹${receipt.originalAmount}`}
                />
                <ReceiptRow
                  label={`Discount (${receipt.discountPercentage}%)`}
                  value={`-₹${receipt.discountAmount}`}
                />

                <div className="flex items-center justify-between mt-4">
                  <span className="text-sm text-purple-200/55">
                    Final Bill
                  </span>
                  <span className="text-2xl font-semibold text-emerald-300">
                    ₹{receipt.finalAmount}
                  </span>
                </div>

                <p className="text-xs text-purple-200/30 mt-4">
                  Created at: {receipt.createdAt}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ReceiptRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-2">
      <span className="text-sm text-purple-200/45">{label}</span>
      <span className="text-sm text-purple-100 text-right">{value}</span>
    </div>
  );
}