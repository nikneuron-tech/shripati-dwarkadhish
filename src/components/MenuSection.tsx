import { useMemo, useState } from "react";
import { Search, Sparkles, Star, ChevronDown, ChevronUp } from "lucide-react";
import { Badge, Button, Card, Input } from "@/components/ui/primitives";
import {
  formatINR,
  isBreakfastWindow,
  Language,
  MENU_ITEMS,
  MenuCategory,
} from "@/data/restaurant";
import { trackEvent } from "@/lib/analytics";

const CATEGORIES: ("All" | MenuCategory)[] = [
  "All",
  "Thalis",
  "Jain Special",
  "Train-Ready",
  "Breakfast",
  "Mains & Breads",
  "Lassi & Sweets",
];

interface MenuSectionProps {
  lang: Language;
  onlyJain: boolean;
  setOnlyJain: (v: boolean) => void;
}

export function MenuSection({ lang, onlyJain, setOnlyJain }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<"All" | MenuCategory>("All");
  const [query, setQuery] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const breakfastAvailable = isBreakfastWindow();

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      if (activeCategory !== "All" && item.category !== activeCategory) return false;
      if (onlyJain && !item.isJainAvailable) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.nameHi.includes(query)
        );
      }
      return true;
    });
  }, [activeCategory, onlyJain, query]);

  const handleCategory = (cat: "All" | MenuCategory) => {
    setActiveCategory(cat);
    trackEvent("menu_filter_used", { type: "category", value: cat });
  };

  const handleJainToggle = () => {
    const next = !onlyJain;
    setOnlyJain(next);
    trackEvent("menu_filter_used", { type: "jain_only", value: next });
  };

  const clearFilters = () => {
    setActiveCategory("All");
    setOnlyJain(false);
    setQuery("");
  };

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#16100B] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
            OUR MENU
          </p>
          <h2
            id="menu-heading"
            className="mt-2 font-display text-[30px] leading-[1.15] sm:text-[44px] sm:leading-[1.1] font-bold text-[#FAF3E3]"
          >
            Pure Veg &amp; Jain Specialties
          </h2>
        </div>

        {/* Sticky Chip Bar + Jain Switch + Search */}
        <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-2 overflow-x-auto pb-1 snap-x">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategory(cat)}
                className={`h-10 shrink-0 snap-start rounded-full px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? "btn-gold-gradient text-[#1A1108]"
                    : "bg-[#1D150F] border border-[#E5AA42]/25 text-[#DFD2BE] hover:border-[#F0C465]/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              role="switch"
              aria-checked={onlyJain}
              onClick={handleJainToggle}
              className={`inline-flex h-12 items-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors cursor-pointer ${
                onlyJain
                  ? "border-[#F0C465] bg-[#F0C465]/20 text-[#FCE39D]"
                  : "border-[#E5AA42]/35 bg-[#1D150F] text-[#DFD2BE]"
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F0C465]" aria-hidden="true" />
              Jain only
            </button>

            <div className="relative w-full sm:w-56">
              <label htmlFor="menu-search" className="sr-only">
                Search dishes
              </label>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B5A38C]" aria-hidden="true" />
              <Input
                id="menu-search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search dishes..."
                className="pl-9"
              />
            </div>
          </div>
        </div>

        <p aria-live="polite" className="mt-4 tabular-nums text-xs font-semibold text-[#B5A38C]">
          Showing {filteredItems.length} {filteredItems.length === 1 ? "dish" : "dishes"}
        </p>

        {/* Dish Grid */}
        <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const isExpanded = expandedId === item.id;
            const showBestSeller = item.isBestSeller && idx % 3 === 0;
            const breakfastClosed = Boolean(item.breakfastOnly && !breakfastAvailable);

            return (
              <Card
                key={item.id}
                className="overflow-hidden flex flex-col justify-between hover:-translate-y-0.5 hover:border-[#F0C465]/45"
              >
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#140E09]">
                    <img
                      src={
                        item.id === "maharaja-thali" || item.id === "jain-satvik-thali"
                          ? "/images/real/maharaja-thali.webp"
                          : item.id === "paneer-lababdar"
                          ? "/images/real/paneer-tikka.webp"
                          : item.id === "dal-makhani-combo"
                          ? "/images/real/navratan-korma.webp"
                          : item.isTrainReady
                          ? "/images/train-food-delivery.jpg"
                          : "/images/maharaja-thali.jpg"
                      }
                      alt={item.name}
                      width={400}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    {showBestSeller && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#0E0A07]/90 border border-[#F0C465]/50 px-2.5 py-0.5 text-[11px] font-bold text-[#FCE39D]">
                        <Star className="h-3 w-3 fill-[#E8A317] text-[#E8A317]" aria-hidden="true" />
                        Best Seller
                      </span>
                    )}
                  </div>

                  <div className="p-5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-[22px] sm:text-[24px] leading-[1.2] font-bold text-[#FAF3E3]">
                          {lang === "hi" ? item.nameHi : item.name}
                        </h3>
                        {lang === "en" && (
                          <p className="text-[13px] font-medium text-[#B5A38C]">
                            {item.nameHi}
                          </p>
                        )}
                      </div>
                      <span className="tabular-nums text-[18px] sm:text-[20px] font-bold text-[#F0C465]">
                        {formatINR(item.price)}
                      </span>
                    </div>

                    <p className={`mt-2 text-sm text-[#DFD2BE] ${isExpanded ? "" : "line-clamp-2"}`}>
                      {item.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E5AA42]/15 pt-3">
                      <div className="flex items-center gap-1.5">
                        <Badge variant="veg">
                          <span className="inline-flex h-2.5 w-2.5 items-center justify-center rounded-[2px] border border-[#6EE7A0]">
                            <span className="h-1 w-1 rounded-full bg-[#6EE7A0]" />
                          </span>
                          Pure Veg
                        </Badge>
                        {item.isJainAvailable && <Badge variant="jain">Jain</Badge>}
                      </div>

                      <button
                        type="button"
                        onClick={() => setExpandedId(isExpanded ? null : item.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#F0C465] hover:underline cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            Less <ChevronUp className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            Details <ChevronDown className="h-3.5 w-3.5" />
                          </>
                        )}
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="mt-2 text-xs text-[#B5A38C]">
                        Prep: {item.prepTime}
                        {item.serves ? ` · Serves ${item.serves}` : ""}
                        {breakfastClosed ? " · Served 7:00 AM – 11:30 AM" : ""}
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {filteredItems.length === 0 && (
          <div className="mt-8 rounded-[16px] border border-dashed border-[#E5AA42]/35 bg-[#1D150F] p-10 text-center space-y-3">
            <p className="text-sm text-[#DFD2BE]">
              No dishes match &ldquo;{query}&rdquo;. Try clearing your filters.
            </p>
            <Button variant="secondary" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
