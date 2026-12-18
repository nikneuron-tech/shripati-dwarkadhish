import {
  Leaf,
  UtensilsCrossed,
  Crown,
  MapPin,
  ChevronRight,
  ConciergeBell,
  Star,
} from "lucide-react";
import { Button, Badge } from "@/components/ui/primitives";
import { getOpenStatus, Language, RESTAURANT_INFO } from "@/data/restaurant";
import { trackEvent } from "@/lib/analytics";

interface HeroSectionProps {
  lang: Language;
  onJumpBook: () => void;
  onJumpMenu: () => void;
}

const PILLARS = [
  { icon: Leaf, label: "100% Pure Veg" },
  { icon: UtensilsCrossed, label: "Delicious Cuisine" },
  { icon: Crown, label: "Premium Experience" },
  { icon: MapPin, label: "Prime Location" },
];

export function HeroSection({ lang, onJumpBook, onJumpMenu }: HeroSectionProps) {
  const status = getOpenStatus();

  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#0E0A07] min-h-[640px] sm:min-h-[700px] flex flex-col justify-between pt-10 pb-8 sm:pt-14 sm:pb-12"
    >
      {/* Atmospheric Real Restaurant Exterior Backdrop */}
      <img
        src="/images/real/exterior.webp"
        alt="Shripati Dwarkadhish Restaurant facade illuminated at evening opposite Agra Fort"
        width={1920}
        height={1080}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-70"
      />
      <div className="hero-night-scrim absolute inset-0" />

      {/* Subtle Gold Krishna Flute Line-Art Motif (Top Right) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute top-4 right-2 sm:right-12 h-56 w-56 sm:h-72 sm:w-72 text-[#F0C465] opacity-25"
        viewBox="0 0 240 240"
        fill="none"
      >
        <path
          d="M145 45C155 30 175 26 188 34C178 44 174 58 175 70"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <circle cx="164" cy="40" r="6" stroke="currentColor" strokeWidth="1.2" />
        <path
          d="M126 74C126 56 140 44 156 44C172 44 184 56 184 74C184 94 170 108 155 108C140 108 126 94 126 74Z"
          stroke="currentColor"
          strokeWidth="1.3"
        />
        <path
          d="M52 94L192 94"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="84" cy="94" r="2" fill="currentColor" />
        <circle cx="98" cy="94" r="2" fill="currentColor" />
        <circle cx="112" cy="94" r="2" fill="currentColor" />
        <path
          d="M124 114C112 132 108 158 118 190M176 112C190 132 194 160 184 192"
          stroke="currentColor"
          strokeWidth="1.3"
        />
      </svg>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium tracking-[0.12em] text-[#DFD2BE]">
          <span className="hidden sm:inline-block h-px w-10 bg-[#F0C465]/60" />
          <span>
            {lang === "hi"
              ? "आगरा का शुद्ध शाकाहारी रेस्तरां"
              : "Pure Veg Restaurant in Agra"}
          </span>
          <span className="hidden sm:inline-block h-px w-10 bg-[#F0C465]/60" />
        </div>

        <h1
          id="hero-heading"
          className="mt-3 font-display text-[44px] leading-[1.04] sm:text-[72px] lg:text-[82px] font-bold text-gold-gradient drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]"
        >
          {RESTAURANT_INFO.name}
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-base sm:text-xl font-medium text-[#FAF3E3]">
          {lang === "hi"
            ? "आगरा किले के ठीक सामने एक शाही पाक-कला अनुभव"
            : "A Culinary Landmark Facing a Historic Landmark"}
        </p>

        {/* Lotus Hairline Divider */}
        <div className="mx-auto my-5 flex max-w-xs items-center justify-center gap-3 text-[#F0C465]">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#F0C465]/70" />
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M12 4C10 8 9 11 12 15C15 11 14 8 12 4Z"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M12 15C8 13 5 10 4 7C7 8 10 11 12 15ZM12 15C16 13 19 10 20 7C17 8 14 11 12 15Z"
              stroke="currentColor"
              strokeWidth="1.3"
            />
          </svg>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#F0C465]/70" />
        </div>

        {/* Primary Glowing Gold Pill CTA */}
        <div className="flex flex-col items-center gap-4">
          <Button
            onClick={() => {
              trackEvent("hero_cta_click", { cta: "book" });
              onJumpBook();
            }}
            variant="primary"
            size="lg"
            className="h-13 px-8 text-base shadow-[0_0_32px_rgba(240,196,101,0.45)]"
          >
            <ConciergeBell className="h-5 w-5" aria-hidden="true" />
            {lang === "hi" ? "टेबल बुक करें" : "Make Reservation"}
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Button>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm">
            <button
              type="button"
              onClick={() => {
                trackEvent("hero_cta_click", { cta: "menu" });
                onJumpMenu();
              }}
              className="font-semibold text-[#F0C465] hover:underline underline-offset-4 cursor-pointer"
            >
              {lang === "hi" ? "मेनू देखें" : "Explore Menu"}
            </button>
            <span className="text-[#E5AA42]/40">·</span>
            <a
              href="#train-food"
              onClick={() => trackEvent("hero_cta_click", { cta: "train" })}
              className="font-semibold text-[#FAF3E3] hover:text-[#F0C465] hover:underline underline-offset-4"
            >
              {lang === "hi" ? "ट्रेन में ऑर्डर करें" : "Order on Train (Agra Cantt / Fort)"}
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <Badge variant="gold" className="tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#E8A317] text-[#E8A317]" aria-hidden="true" />
              {RESTAURANT_INFO.rating} · {RESTAURANT_INFO.totalRatings.toLocaleString()} Google ratings
            </Badge>
            <Badge variant={status.isOpen ? "live" : "outline"}>
              <span
                className={`h-2 w-2 rounded-full ${
                  status.isOpen ? "bg-[#2E9B5B]" : "bg-[#B5A38C]"
                }`}
              />
              {status.isOpen ? "Open now · closes 12 AM" : "Opens 7:00 AM"}
            </Badge>
          </div>
        </div>
      </div>

      {/* Bottom 4-Pillar Glassmorphic Bar */}
      <div className="relative z-10 mx-auto mt-10 w-full max-w-[920px] px-4 sm:px-6">
        <div className="grid grid-cols-4 divide-x divide-[#E5AA42]/25 rounded-[18px] border border-[#E5AA42]/35 bg-[#140E09]/80 backdrop-blur-md py-3.5 px-2 shadow-[0_12px_32px_rgba(0,0,0,0.65)]">
          {PILLARS.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.label}
                className="flex flex-col items-center justify-center gap-1.5 px-1 text-center"
              >
                <Icon className="h-5 w-5 text-[#F0C465]" aria-hidden="true" />
                <span className="text-[11px] sm:text-xs font-medium text-[#FAF3E3] leading-tight">
                  {p.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
