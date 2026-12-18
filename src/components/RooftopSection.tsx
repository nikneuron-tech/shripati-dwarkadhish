import { ArrowRight } from "lucide-react";

export type SeatingOption = "Rooftop with Fort view" | "AC Hall" | "Group Hall";

interface RooftopSectionProps {
  selectedSeating: SeatingOption;
  onSelectSeating: (s: SeatingOption) => void;
}

const SPACES: { title: SeatingOption; desc: string; tag: string }[] = [
  {
    title: "Rooftop with Fort view",
    desc: "Open-air terrace dining facing the red sandstone walls of Agra Fort, best at golden hour.",
    tag: "Most requested",
  },
  {
    title: "AC Hall",
    desc: "Cool, comfortable indoor seating ideal for midday lunches and families with elders or kids.",
    tag: "Family friendly",
  },
  {
    title: "Group Hall",
    desc: "Spacious seating for 10 to 40+ guests with coordinated thali or buffet service.",
    tag: "10+ guests",
  },
];

export function RooftopSection({
  selectedSeating,
  onSelectSeating,
}: RooftopSectionProps) {
  return (
    <section
      id="rooftop"
      aria-labelledby="rooftop-heading"
      className="bg-[#0E0A07] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
            ROOFTOP &amp; SEATING
          </p>
          <h2
            id="rooftop-heading"
            className="mt-2 font-display text-[30px] leading-[1.15] sm:text-[44px] sm:leading-[1.1] font-bold text-[#FAF3E3]"
          >
            Choose your table before you arrive
          </h2>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Photo Mosaic */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="col-span-2 overflow-hidden rounded-[16px] border border-[#E5AA42]/25 shadow-lg">
              <img
                src="/images/real/interior.webp"
                alt="Shripati Dwarkadhish Restaurant Interior Dining Hall"
                width={1200}
                height={800}
                loading="lazy"
                className="aspect-[3/2] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[16px] border border-[#E5AA42]/25 shadow-lg">
              <img
                src="/images/real/dining-gate.webp"
                alt="Shripati Dwarkadhish Dining Area facing Agra Red Fort Gate"
                width={600}
                height={600}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-[16px] border border-[#E5AA42]/25 shadow-lg">
              <img
                src="/images/real/fort-view.webp"
                alt="Agra Red Fort view from Shripati Dwarkadhish"
                width={600}
                height={600}
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          {/* Selectable Seating Cards */}
          <div className="lg:col-span-6 space-y-4">
            {SPACES.map((space) => {
              const active = selectedSeating === space.title;
              return (
                <button
                  key={space.title}
                  type="button"
                  onClick={() => onSelectSeating(space.title)}
                  className={`w-full rounded-[16px] border p-5 text-left transition-all cursor-pointer ${
                    active
                      ? "border-[#F0C465] bg-[#1D150F] shadow-[0_0_24px_rgba(240,196,101,0.18)]"
                      : "border-[#E5AA42]/20 bg-[#16100B] hover:border-[#E5AA42]/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[22px] sm:text-[26px] font-bold text-[#FAF3E3]">
                      {space.title}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#E5AA42]/15 border border-[#E5AA42]/35 px-2.5 py-0.5 text-xs font-semibold text-[#F0C465]">
                      {space.tag}
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[#DFD2BE]">{space.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
