import { useRef, useState } from "react";
import {
  MessageCircle,
  Sparkles,
  AlertCircle,
  MapPin,
  Clock,
  Users,
} from "lucide-react";
import { Button, Card, Input } from "@/components/ui/primitives";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { buildSafeWhatsAppUrl, generateOrderRef } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";
import type { SeatingOption } from "@/components/RooftopSection";

const TIME_SLOTS = [
  "8:30 AM",
  "1:00 PM",
  "5:30 PM",
  "7:30 PM",
  "9:00 PM",
  "10:30 PM",
];

interface BookingAndGroupSectionProps {
  seating: SeatingOption;
  setSeating: (s: SeatingOption) => void;
}

export function BookingAndGroupSection({
  seating,
  setSeating,
}: BookingAndGroupSectionProps) {
  const today = new Date().toISOString().split("T")[0];
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState(today);
  const [timeSlot, setTimeSlot] = useState("7:30 PM");
  const [jainRequired, setJainRequired] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [isSending, setIsSending] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  const isGroup = guests >= 10 || seating === "Group Hall";

  const handleBookWhatsApp = () => {
    if (!name.trim()) {
      setErrorMsg("Please enter your name for the table reservation.");
      nameRef.current?.focus();
      return;
    }
    setErrorMsg("");
    setIsSending(true);

    const ref = generateOrderRef();
    const msg = `🍽️ *TABLE BOOKING* · Ref ${ref}\n${RESTAURANT_INFO.name}\n\n• Name: ${name.trim()}${
      phone.trim() ? `\n• Phone: ${phone.trim()}` : ""
    }\n• Guests: ${guests}\n• Date: ${date}\n• Time: ${timeSlot}\n• Seating: ${seating}\n• Jain Prep: ${
      jainRequired ? "Yes (Separate Jain Prep)" : "Pure Veg"
    }\n\nPlease confirm availability!`;

    trackEvent("booking_whatsapp_send", { guests, is_group: isGroup });
    window.open(buildSafeWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setTimeout(() => setIsSending(false), 2000);
  };

  return (
    <section
      id="book"
      aria-labelledby="book-heading"
      className="bg-[#16100B] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
            RESERVATIONS
          </p>
          <h2
            id="book-heading"
            className="mt-2 font-display text-[30px] leading-[1.15] sm:text-[44px] sm:leading-[1.1] font-bold text-[#FAF3E3]"
          >
            Make a Reservation
          </h2>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Left 7 cols */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="book-name" className="text-xs font-semibold text-[#DFD2BE]">
                    Your Name *
                  </label>
                  <Input
                    ref={nameRef}
                    id="book-name"
                    autoComplete="name"
                    className="mt-1.5"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Aarav Sharma"
                  />
                </div>
                <div>
                  <label htmlFor="book-phone" className="text-xs font-semibold text-[#DFD2BE]">
                    Phone (recommended)
                  </label>
                  <Input
                    id="book-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="mt-1.5"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs font-semibold text-[#DFD2BE]">
                    Guests (1–40)
                  </label>
                  <div className="mt-1.5 flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="h-12 w-12 rounded-[10px] border border-[#E5AA42]/35 bg-[#140E09] font-bold text-[#FAF3E3] cursor-pointer"
                    >
                      -
                    </button>
                    <span
                      aria-live="polite"
                      className="tabular-nums flex-1 text-center text-base font-bold text-[#FAF3E3]"
                    >
                      {guests} {guests === 1 ? "Guest" : "Guests"}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(40, g + 1))}
                      className="h-12 w-12 rounded-[10px] border border-[#E5AA42]/35 bg-[#140E09] font-bold text-[#FAF3E3] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="book-date" className="text-xs font-semibold text-[#DFD2BE]">
                    Date
                  </label>
                  <Input
                    id="book-date"
                    type="date"
                    min={today}
                    className="mt-1.5"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#DFD2BE]">Preferred Time</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`h-10 rounded-full border px-4 text-xs font-semibold tabular-nums cursor-pointer ${
                        timeSlot === slot
                          ? "border-[#F0C465] bg-[#F0C465] text-[#1A1108]"
                          : "border-[#E5AA42]/25 bg-[#140E09] text-[#DFD2BE]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#DFD2BE]">Seating</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  {(
                    [
                      "Rooftop with Fort view",
                      "AC Hall",
                      "Group Hall",
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSeating(opt)}
                      className={`h-11 rounded-[10px] border px-3 text-xs font-semibold cursor-pointer ${
                        seating === opt
                          ? "border-[#F0C465] bg-[#E5AA42]/20 text-[#FCE39D]"
                          : "border-[#E5AA42]/20 bg-[#140E09] text-[#DFD2BE]"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-2.5 rounded-[10px] border border-[#E5AA42]/20 bg-[#140E09] px-3.5 py-3 text-xs font-semibold text-[#FAF3E3] cursor-pointer">
                <input
                  type="checkbox"
                  checked={jainRequired}
                  onChange={(e) => setJainRequired(e.target.checked)}
                  className="h-4 w-4 accent-[#F0C465]"
                />
                <Sparkles className="h-3.5 w-3.5 text-[#F0C465]" aria-hidden="true" />
                Include Separate Jain Food Preparation
              </label>

              <div className="rounded-[10px] bg-[#140E09] border border-[#E5AA42]/20 px-4 py-3 text-xs text-[#DFD2BE]">
                <strong className="text-[#F0C465]">Summary:</strong> {guests}{" "}
                {guests === 1 ? "guest" : "guests"} · {date} at {timeSlot} · {seating}
                {jainRequired ? " · Separate Jain Prep" : ""}
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-[10px] border border-red-400/40 bg-red-950/50 px-3.5 py-2.5 text-xs font-semibold text-red-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  {errorMsg}
                </div>
              )}

              <Button
                onClick={handleBookWhatsApp}
                variant="primary"
                size="lg"
                isLoading={isSending}
                className="w-full"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Send Booking on WhatsApp
              </Button>
            </Card>
          </div>

          {/* Right 5 cols */}
          <div className="lg:col-span-5 space-y-5">
            <Card className="p-6 space-y-5">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
                  LOCATION &amp; HOURS
                </p>
                <div className="mt-3 flex items-start gap-2.5 text-sm text-[#DFD2BE]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F0C465]" aria-hidden="true" />
                  <div>
                    <p className="font-bold text-[#FAF3E3]">{RESTAURANT_INFO.name}</p>
                    <p>{RESTAURANT_INFO.canonicalAddress}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-start gap-2.5 text-sm text-[#DFD2BE]">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F0C465]" aria-hidden="true" />
                  <p>{RESTAURANT_INFO.hours}</p>
                </div>
              </div>

              {isGroup && (
                <div className="rounded-[12px] border border-[#F0C465]/35 bg-[#F0C465]/10 p-4 text-xs text-[#FCE39D] flex items-start gap-2.5">
                  <Users className="h-4 w-4 shrink-0 mt-0.5 text-[#F0C465]" aria-hidden="true" />
                  <div>
                    <p className="font-bold">Group Booking (10+ Guests)</p>
                    <p className="mt-1 leading-relaxed">
                      We arrange dedicated Group Hall or Rooftop seating and custom
                      group buffets. Our team confirms menu options directly on WhatsApp.
                    </p>
                  </div>
                </div>
              )}

              <div className="overflow-hidden rounded-[12px] border border-[#E5AA42]/25 bg-[#140E09]">
                <img
                  src="/images/real/metro-fort.webp"
                  alt="Agra Fort and Dr. B.R. Ambedkar Metro Station seen from outside Shripati Dwarkadhish"
                  width={480}
                  height={260}
                  loading="lazy"
                  className="h-44 w-full object-cover"
                />
                <div className="p-3 text-xs text-[#B5A38C]">
                  2 min walk from {RESTAURANT_INFO.metroStation} (Exit Gate 1).
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
