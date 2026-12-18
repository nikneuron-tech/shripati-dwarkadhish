import { useState } from "react";
import {
  CheckCircle2,
  MessageCircle,
  ShieldCheck,
  Clock,
  Sparkles,
  IndianRupee,
  Copy,
  Phone,
  AlertCircle,
} from "lucide-react";
import { Button, Badge, Card, Input } from "@/components/ui/primitives";
import { formatINR, MENU_ITEMS, RESTAURANT_INFO } from "@/data/restaurant";
import {
  buildSafeWhatsAppUrl,
  copyToClipboard,
  generateOrderRef,
} from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const TRAIN_MEALS = MENU_ITEMS.filter((m) => m.isTrainReady);

export function TrainFoodSection() {
  const [station, setStation] = useState<"Agra Cantt (AGC)" | "Agra Fort (AF)">(
    "Agra Cantt (AGC)"
  );
  const [pnr, setPnr] = useState("");
  const [trainNo, setTrainNo] = useState("");
  const [eta, setEta] = useState("");
  const [coach, setCoach] = useState("");
  const [berth, setBerth] = useState("");
  const [selectedMealId, setSelectedMealId] = useState(TRAIN_MEALS[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [jainMode, setJainMode] = useState(false);
  const [paymentMode, setPaymentMode] = useState<
    "UPI on Delivery" | "Pay UPI Now" | "Cash on Seat"
  >("UPI on Delivery");
  const [errorMsg, setErrorMsg] = useState("");
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const selectedMeal =
    TRAIN_MEALS.find((m) => m.id === selectedMealId) ?? TRAIN_MEALS[0];
  const total = (selectedMeal?.price ?? 260) * qty;

  const formatPnrInput = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 10);
    if (digits.length > 3) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    return digits;
  };

  const handleWhatsAppTrainOrder = () => {
    const cleanPnr = pnr.replace(/\D/g, "");
    if (!cleanPnr && !trainNo.trim()) {
      setErrorMsg("Enter either a 10-digit PNR or your Train number/name.");
      return;
    }
    if (cleanPnr && cleanPnr.length !== 10) {
      setErrorMsg("Enter the full 10-digit PNR, or leave it blank and enter your Train number.");
      return;
    }
    setErrorMsg("");
    setIsSending(true);

    const ref = generateOrderRef();
    const msg = `🚂 *TRAIN FOOD ORDER* · Ref ${ref}\n${RESTAURANT_INFO.name}\n\n• Station: ${station}\n• Train / PNR: ${trainNo.trim() || cleanPnr}\n• Arrival time: ${eta.trim() || "Will share"}\n• Coach / Berth: ${coach.trim() || "TBD"} / ${berth.trim() || "TBD"}\n• Meal: ${selectedMeal?.name} × ${qty}\n• Diet: ${jainMode ? "PURE JAIN (no onion, garlic, root veg)" : "Pure Veg"}\n• Payment: ${paymentMode}\n• Est. total: ${formatINR(total)}\n\nPlease confirm availability and delivery time.`;

    trackEvent("train_whatsapp_send", {
      station,
      meal_id: selectedMeal?.id ?? "",
      total,
    });

    setSentMessage(msg);
    window.open(buildSafeWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
    setTimeout(() => setIsSending(false), 2000);
  };

  const handleCopy = async () => {
    if (!sentMessage) return;
    const ok = await copyToClipboard(sentMessage);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="train-food"
      aria-labelledby="train-heading"
      className="bg-[#0E0A07] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left 5 cols */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
              ORDER ON TRAIN · AGC &amp; AF STATIONS
            </p>

            <h2
              id="train-heading"
              className="font-display text-[30px] leading-[1.15] sm:text-[44px] sm:leading-[1.1] font-bold text-[#FAF3E3]"
            >
              Hot Pure Veg &amp; Jain Meals Delivered to Your Seat
            </h2>

            <p className="text-[16px] leading-[1.65] text-[#DFD2BE]">
              Passing through <strong className="text-[#FAF3E3]">Agra Cantt (AGC)</strong> or{" "}
              <strong className="text-[#FAF3E3]">Agra Fort (AF)</strong>? Order ahead and our runner meets you
              at your coach door with spill-proof, heat-sealed boxes.
            </p>

            <div className="rounded-[12px] border border-[#F0C465]/35 bg-[#F0C465]/10 p-4 text-xs text-[#FCE39D] flex items-start gap-2.5">
              <Clock className="h-4 w-4 shrink-0 mt-0.5 text-[#F0C465]" aria-hidden="true" />
              <span>
                <strong>Timing cut-off:</strong> Order at least{" "}
                <strong>45–60 minutes before arrival</strong> (or 2 hours for large
                groups) so the kitchen can confirm on WhatsApp.
              </span>
            </div>

            <div className="overflow-hidden rounded-[16px] border border-[#E5AA42]/25 shadow-lg">
              <img
                src="/images/train-food-delivery.jpg"
                alt="Heat-sealed compartmentalized vegetarian train meal boxes ready for station delivery"
                width={600}
                height={400}
                loading="lazy"
                className="h-56 w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs text-[#DFD2BE]">
              <div className="flex items-center gap-2 rounded-[12px] border border-[#E5AA42]/20 bg-[#1D150F] p-3">
                <ShieldCheck className="h-4 w-4 text-[#6EE7A0] shrink-0" aria-hidden="true" />
                <span>Spill-proof &amp; Separate Jain option</span>
              </div>
              <div className="flex items-center gap-2 rounded-[12px] border border-[#E5AA42]/20 bg-[#1D150F] p-3">
                <CheckCircle2 className="h-4 w-4 text-[#F0C465] shrink-0" aria-hidden="true" />
                <span>PNR is never stored on servers</span>
              </div>
            </div>
          </div>

          {/* Right 7 cols */}
          <div className="lg:col-span-7">
            <Card className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5AA42]/20 pb-4">
                <div>
                  <h3 className="font-display text-[22px] sm:text-[26px] font-bold text-[#FAF3E3]">
                    Express Train Order Builder
                  </h3>
                  <p className="text-xs text-[#B5A38C]">
                    1. Station &amp; Train · 2. Meal · 3. Seat · 4. Send on WhatsApp
                  </p>
                </div>
                <span className="tabular-nums rounded-full bg-[#E5AA42]/15 border border-[#E5AA42]/35 px-3 py-1 text-xs font-bold text-[#F0C465]">
                  Est. {formatINR(total)}
                </span>
              </div>

              {/* Step 1 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F0C465]">
                  1 · Station, Train &amp; Arrival Time
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2.5" role="radiogroup" aria-label="Railway station">
                  {(
                    [
                      { name: "Agra Cantt (AGC)", note: "45–60 min lead time" },
                      { name: "Agra Fort (AF)", note: "30–45 min lead time" },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.name}
                      type="button"
                      role="radio"
                      aria-checked={station === st.name}
                      onClick={() => setStation(st.name)}
                      className={`rounded-[12px] border px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        station === st.name
                          ? "border-[#F0C465] bg-[#E5AA42]/15 text-[#FAF3E3]"
                          : "border-[#E5AA42]/20 bg-[#140E09] text-[#DFD2BE] hover:border-[#E5AA42]/45"
                      }`}
                    >
                      <div className="text-xs sm:text-sm font-bold text-[#FAF3E3]">
                        {st.name}
                      </div>
                      <div className="text-[11px] text-[#B5A38C]">{st.note}</div>
                    </button>
                  ))}
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  <div>
                    <label htmlFor="train-pnr" className="text-xs font-semibold text-[#DFD2BE]">
                      PNR (10 digits, optional)
                    </label>
                    <Input
                      id="train-pnr"
                      inputMode="numeric"
                      value={pnr}
                      onChange={(e) => setPnr(formatPnrInput(e.target.value))}
                      placeholder="123-4567890"
                      className="mt-1 tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="train-no" className="text-xs font-semibold text-[#DFD2BE]">
                      Train No. / Name
                    </label>
                    <Input
                      id="train-no"
                      value={trainNo}
                      onChange={(e) => setTrainNo(e.target.value)}
                      placeholder="12050 Gatimaan"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="train-eta" className="text-xs font-semibold text-[#DFD2BE]">
                      Arrival Time
                    </label>
                    <Input
                      id="train-eta"
                      value={eta}
                      onChange={(e) => setEta(e.target.value)}
                      placeholder="e.g. 9:45 AM"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F0C465]">
                  2 · Choose Train-Ready Meal
                </p>
                <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
                  {TRAIN_MEALS.map((meal) => (
                    <button
                      key={meal.id}
                      type="button"
                      onClick={() => {
                        setSelectedMealId(meal.id);
                        if (meal.isPureJain) setJainMode(true);
                      }}
                      className={`flex flex-col justify-between rounded-[12px] border p-3 text-left transition-colors cursor-pointer ${
                        selectedMealId === meal.id
                          ? "border-[#F0C465] bg-[#E5AA42]/15"
                          : "border-[#E5AA42]/20 bg-[#140E09] hover:border-[#E5AA42]/45"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-bold text-[#FAF3E3]">
                          {meal.name}
                        </span>
                        <span className="tabular-nums text-sm font-bold text-[#F0C465]">
                          {formatINR(meal.price)}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        {meal.isPureJain ? (
                          <Badge variant="jain" className="text-[10px] py-0">
                            Jain
                          </Badge>
                        ) : (
                          <Badge variant="veg" className="text-[10px] py-0">
                            Pure Veg
                          </Badge>
                        )}
                        <span className="text-[11px] text-[#B5A38C]">
                          Prep: {meal.prepTime}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-[10px] bg-[#140E09] px-3.5 py-2.5 border border-[#E5AA42]/20">
                  <label className="flex items-center gap-2 text-xs font-semibold text-[#FAF3E3] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={jainMode}
                      disabled={selectedMeal?.isPureJain}
                      onChange={(e) => setJainMode(e.target.checked)}
                      className="h-4 w-4 accent-[#F0C465]"
                    />
                    <Sparkles className="h-3.5 w-3.5 text-[#F0C465]" aria-hidden="true" />
                    <span>
                      Pure Jain Prep (No Onion/Garlic/Root Veg)
                      {selectedMeal?.isPureJain ? " — Always on" : ""}
                    </span>
                  </label>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-[#B5A38C]">Qty:</span>
                    <button
                      type="button"
                      aria-label="Decrease meal quantity"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="h-11 w-11 rounded-[10px] border border-[#E5AA42]/35 bg-[#1D150F] font-bold text-[#FAF3E3] cursor-pointer"
                    >
                      -
                    </button>
                    <span aria-live="polite" className="tabular-nums w-6 text-center text-sm font-bold">
                      {qty}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase meal quantity"
                      onClick={() => setQty((q) => Math.min(10, q + 1))}
                      className="h-11 w-11 rounded-[10px] border border-[#E5AA42]/35 bg-[#1D150F] font-bold text-[#FAF3E3] cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F0C465]">
                  3 · Coach &amp; Berth (Optional if not charted yet)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="train-coach" className="text-xs font-semibold text-[#DFD2BE]">
                      Coach
                    </label>
                    <Input
                      id="train-coach"
                      value={coach}
                      onChange={(e) => setCoach(e.target.value)}
                      placeholder="e.g., B4, A1"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <label htmlFor="train-berth" className="text-xs font-semibold text-[#DFD2BE]">
                      Seat / Berth
                    </label>
                    <Input
                      id="train-berth"
                      value={berth}
                      onChange={(e) => setBerth(e.target.value)}
                      placeholder="e.g., 32"
                      className="mt-1"
                    />
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F0C465]">
                  4 · Payment Preference
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {(["UPI on Delivery", "Pay UPI Now", "Cash on Seat"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPaymentMode(mode)}
                      className={`inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold cursor-pointer ${
                        paymentMode === mode
                          ? "border-[#F0C465] bg-[#F0C465] text-[#1A1108]"
                          : "border-[#E5AA42]/25 bg-[#140E09] text-[#DFD2BE]"
                      }`}
                    >
                      <IndianRupee className="h-3 w-3" aria-hidden="true" />
                      {mode}
                    </button>
                  ))}
                </div>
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
                onClick={handleWhatsAppTrainOrder}
                variant="whatsapp"
                size="lg"
                isLoading={isSending}
                className="w-full"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Send Train Order on WhatsApp · {formatINR(total)}
              </Button>

              {sentMessage && (
                <div className="rounded-[12px] border border-[#2E9B5B]/45 bg-[#2E9B5B]/15 p-4 text-xs text-[#FAF3E3] space-y-2.5">
                  <p className="font-bold text-[#6EE7A0]">
                    Message ready in WhatsApp. Tap Send there to complete your order.
                  </p>
                  <p className="text-[#DFD2BE]">
                    Your order is confirmed only after our reply on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <Button type="button" size="sm" variant="secondary" onClick={handleCopy}>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      {copied ? "Copied!" : "Copy Message"}
                    </Button>
                    <a
                      href={RESTAURANT_INFO.phoneHref}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-[#E5AA42]/40 bg-[#140E09] px-3.5 text-xs font-semibold text-[#FAF3E3]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#F0C465]" aria-hidden="true" />
                      Call Kitchen
                    </a>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
