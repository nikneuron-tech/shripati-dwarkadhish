import { useEffect, useRef, useState } from "react";
import { Phone, Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/primitives";
import { getOpenStatus, Language, RESTAURANT_INFO } from "@/data/restaurant";

interface NavbarProps {
  lang: Language;
  setLang: (l: Language) => void;
  onBookClick: () => void;
  onOpenJain: () => void;
  mobileSheetOpen: boolean;
  setMobileSheetOpen: (open: boolean) => void;
}

const NAV_LINKS = [
  { id: "menu", label: "Menu", href: "#menu" },
  { id: "jain", label: "Jain Food", href: "#menu" },
  { id: "train-food", label: "Train Food", href: "#train-food" },
  { id: "rooftop", label: "Rooftop", href: "#rooftop" },
  { id: "reviews", label: "Reviews", href: "#reviews" },
  { id: "location", label: "Find Us", href: "#location" },
];

export function Navbar({
  lang,
  setLang,
  onBookClick,
  onOpenJain,
  mobileSheetOpen,
  setMobileSheetOpen,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("top");
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const status = getOpenStatus();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["menu", "train-food", "rooftop", "book", "reviews", "location"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileSheetOpen) return;
    closeBtnRef.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileSheetOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileSheetOpen, setMobileSheetOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full">
        {/* Layer 1: Midnight Bronze Info Strip (36px) */}
        <div
          className={`border-b border-[#E5AA42]/15 bg-[#16100B] text-[#DFD2BE] text-[13px] transition-all duration-200 overflow-hidden ${
            scrolled ? "h-0 opacity-0 border-b-0" : "h-9 opacity-100"
          }`}
        >
          <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <p className="truncate font-medium">
              <span className="sm:hidden text-[#F0C465]">
                {status.isOpen ? "Open now · closes 12 AM" : "Closed · opens 7:00 AM"}
              </span>
              <span className="hidden sm:inline">
                Open daily 7:00 AM – 12:00 AM · Opposite Agra Fort · 2 min from{" "}
                {RESTAURANT_INFO.metroStation}
              </span>
            </p>
            <div className="hidden md:flex items-center gap-4">
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="font-semibold text-[#F0C465] hover:underline"
              >
                {RESTAURANT_INFO.phoneDisplay}
              </a>
              <span className="text-[#E5AA42]/35">·</span>
              <button
                type="button"
                onClick={() => setLang(lang === "en" ? "hi" : "en")}
                className="hover:text-[#F0C465] font-semibold cursor-pointer"
              >
                {lang === "en" ? "हिन्दी" : "English"}
              </button>
            </div>
          </div>
        </div>

        {/* Layer 2: Main Navbar */}
        <div
          className={`border-b border-[#E5AA42]/20 bg-[#0E0A07]/92 backdrop-blur-md transition-all duration-200 ${
            scrolled ? "h-[60px] shadow-[0_8px_30px_rgba(0,0,0,0.6)]" : "h-[64px] sm:h-[74px]"
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
            <a
              href="#top"
              className="flex items-center gap-3 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0C465]"
            >
              <img
                src="/images/real/logo.webp"
                alt="Shripati Dwarkadhish logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover border border-[#E5AA42]/50 bg-[#1D150F]"
              />
              <div>
                <span className="block font-display text-[21px] sm:text-[23px] font-bold leading-none text-gold-gradient">
                  {RESTAURANT_INFO.name}
                </span>
                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.26em] text-[#DFD2BE]">
                  — RESTAURANT —
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={() => {
                      if (link.id === "jain") onOpenJain();
                    }}
                    className={`relative px-3 py-2 text-[14px] font-semibold transition-colors ${
                      isActive
                        ? "text-[#F0C465]"
                        : "text-[#DFD2BE] hover:text-[#FAF3E3]"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#F0C465] rounded-full"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Right Controls */}
            <div className="hidden lg:flex items-center gap-3">
              <div
                role="group"
                aria-label="Language switch"
                className="inline-flex rounded-full border border-[#E5AA42]/30 bg-[#1D150F] p-0.5 text-xs font-semibold"
              >
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                    lang === "en"
                      ? "bg-[#F0C465] text-[#1A1108]"
                      : "text-[#DFD2BE]"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("hi")}
                  className={`rounded-full px-3 py-1.5 transition-colors cursor-pointer ${
                    lang === "hi"
                      ? "bg-[#F0C465] text-[#1A1108]"
                      : "text-[#DFD2BE]"
                  }`}
                >
                  हिन्दी
                </button>
              </div>

              <Button onClick={onBookClick} variant="primary" size="md">
                Make Reservation
              </Button>
            </div>

            {/* Mobile Right Controls */}
            <div className="flex lg:hidden items-center gap-2">
              <a
                href={RESTAURANT_INFO.phoneHref}
                aria-label="Call restaurant"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5AA42]/35 bg-[#1D150F] text-[#F0C465]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
              </a>
              <button
                ref={menuBtnRef}
                type="button"
                aria-label="Open menu"
                aria-expanded={mobileSheetOpen}
                onClick={() => setMobileSheetOpen(true)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5AA42]/35 bg-[#1D150F] text-[#F0C465] cursor-pointer"
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Layer 3: Mobile Menu Sheet */}
      {mobileSheetOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex flex-col bg-[#0E0A07] lg:hidden"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#E5AA42]/20 px-4">
            <span className="font-display text-2xl font-bold text-gold-gradient">
              {RESTAURANT_INFO.name}
            </span>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close menu"
              onClick={() => {
                setMobileSheetOpen(false);
                menuBtnRef.current?.focus();
              }}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E5AA42]/35 bg-[#1D150F] text-[#F0C465] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-4 py-4">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    if (link.id === "jain") onOpenJain();
                    setMobileSheetOpen(false);
                  }}
                  className={`flex h-14 items-center justify-between border-b border-[#E5AA42]/15 px-2 font-display text-[22px] font-semibold ${
                    isActive
                      ? "border-l-4 border-l-[#F0C465] text-[#F0C465]"
                      : "text-[#FAF3E3]"
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="h-5 w-5 text-[#B5A38C]" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="border-t border-[#E5AA42]/20 bg-[#16100B] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#DFD2BE]">Language</span>
              <div className="inline-flex rounded-full border border-[#E5AA42]/30 bg-[#1D150F] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    lang === "en" ? "bg-[#F0C465] text-[#1A1108]" : "text-[#DFD2BE]"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLang("hi")}
                  className={`rounded-full px-3 py-1 cursor-pointer ${
                    lang === "hi" ? "bg-[#F0C465] text-[#1A1108]" : "text-[#DFD2BE]"
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => {
                  setMobileSheetOpen(false);
                  onBookClick();
                }}
                variant="primary"
                size="lg"
              >
                Make Reservation
              </Button>
              <a
                href={RESTAURANT_INFO.phoneHref}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-[#E5AA42]/45 bg-[#1D150F] text-[15px] font-semibold text-[#FAF3E3]"
              >
                <Phone className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
                Call
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
