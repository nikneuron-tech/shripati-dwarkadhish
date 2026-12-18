import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WhyShripatiSection } from "@/components/WhyShripatiSection";
import { TrainFoodSection } from "@/components/TrainFoodSection";
import { MenuSection } from "@/components/MenuSection";
import { RooftopSection, SeatingOption } from "@/components/RooftopSection";
import { BookingAndGroupSection } from "@/components/BookingAndGroupSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FindUsSection } from "@/components/FindUsSection";
import { AiChatbot } from "@/components/AiChatbot";
import { StickyActionBar } from "@/components/StickyActionBar";
import { Language, RESTAURANT_INFO } from "@/data/restaurant";
import { buildSafeWhatsAppUrl } from "@/lib/whatsapp";

function loadStoredLang(): Language {
  try {
    const saved = localStorage.getItem("shripati_lang");
    if (saved === "hi" || saved === "en") return saved;
  } catch {
    // ignore
  }
  return "en";
}

export function App() {
  const [lang, setLang] = useState<Language>(loadStoredLang);
  const [onlyJain, setOnlyJain] = useState(false);
  const [seating, setSeating] = useState<SeatingOption>("Rooftop with Fort view");
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("shripati_lang", lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0E0A07] pb-20 sm:pb-0">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-[#F0C465] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1A1108]"
      >
        Skip to main content
      </a>

      <Navbar
        lang={lang}
        setLang={setLang}
        onBookClick={() => scrollTo("book")}
        onOpenJain={() => setOnlyJain(true)}
        mobileSheetOpen={mobileSheetOpen}
        setMobileSheetOpen={setMobileSheetOpen}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          lang={lang}
          onJumpBook={() => scrollTo("book")}
          onJumpMenu={() => scrollTo("menu")}
        />
        <WhyShripatiSection />
        <TrainFoodSection />
        <MenuSection lang={lang} onlyJain={onlyJain} setOnlyJain={setOnlyJain} />
        <RooftopSection
          selectedSeating={seating}
          onSelectSeating={(opt) => {
            setSeating(opt);
            scrollTo("book");
          }}
        />
        <BookingAndGroupSection seating={seating} setSeating={setSeating} />
        <ReviewsSection />
        <FindUsSection />

        {/* Royal Burnished Gold CTA Band */}
        <section
          aria-label="Book your visit"
          className="border-t border-[#E5AA42]/30 bg-gradient-to-r from-[#2A1C10] via-[#3A2715] to-[#2A1C10] py-14 sm:py-16"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-display text-[32px] sm:text-[42px] leading-[1.1] font-bold text-gold-gradient">
                Visiting Agra Fort today?
              </h2>
              <p className="mt-2 text-base text-[#DFD2BE]">
                Reserve your rooftop or AC hall table in 30 seconds on WhatsApp.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="#book"
                className="btn-gold-gradient inline-flex h-12 items-center justify-center rounded-full px-7 text-[15px] font-semibold text-[#1A1108]"
              >
                Make Reservation
              </a>
              <a
                href={buildSafeWhatsAppUrl(
                  "Namaste! I would like to book a table at Shripati Dwarkadhish."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full border border-[#E5AA42]/50 px-6 text-[15px] font-semibold text-[#FAF3E3] hover:bg-[#E5AA42]/10 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Deep Obsidian Footer */}
      <footer className="border-t border-[#E5AA42]/20 bg-[#0A0705] text-[#FAF3E3] py-12">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/real/logo.webp"
                alt="Shripati Dwarkadhish logo"
                width={48}
                height={48}
                loading="lazy"
                className="h-12 w-12 rounded-full object-cover border border-[#E5AA42]/45 bg-[#1D150F]"
              />
              <p className="font-display text-2xl font-bold text-gold-gradient">
                {RESTAURANT_INFO.name}
              </p>
            </div>
            <p className="mt-2.5 text-sm text-[#B5A38C]">
              {RESTAURANT_INFO.canonicalAddress}
            </p>
            <p className="mt-1 text-sm text-[#B5A38C]">
              {RESTAURANT_INFO.metroStation} ({RESTAURANT_INFO.metroWalkTime})
            </p>
          </div>

          <div className="text-sm text-[#DFD2BE] space-y-1.5">
            <p className="font-semibold text-[#F0C465]">Hours &amp; Contact</p>
            <p>{RESTAURANT_INFO.hours}</p>
            <p>
              <a href={RESTAURANT_INFO.phoneHref} className="hover:text-[#F0C465] underline">
                {RESTAURANT_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="text-xs text-[#B5A38C] space-y-1.5 md:text-right">
            <p className="font-semibold text-[#F0C465]">
              {RESTAURANT_INFO.rating}★ ({RESTAURANT_INFO.totalRatings.toLocaleString()} Google ratings)
            </p>
            <p>100% Pure Vegetarian · Separate Jain Preparation</p>
            <p>FSSAI: {RESTAURANT_INFO.fssaiNumber}</p>
          </div>
        </div>
      </footer>

      <AiChatbot hidden={mobileSheetOpen} />
      <StickyActionBar hidden={mobileSheetOpen} />
    </div>
  );
}

export default App;
