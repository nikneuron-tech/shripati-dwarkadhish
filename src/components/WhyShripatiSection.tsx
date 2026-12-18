import { Leaf, Sparkles, MapPin } from "lucide-react";
import { Card } from "@/components/ui/primitives";
import { RESTAURANT_INFO } from "@/data/restaurant";

const HIGHLIGHTS = [
  {
    icon: Leaf,
    title: "100% Pure Veg",
    body: "Strictly vegetarian kitchen serving North Indian, South Indian, and Agra breakfast classics. Nothing non-vegetarian is cooked here.",
  },
  {
    icon: Sparkles,
    title: "Separate Jain Preparation",
    body: "Prepared without onion, garlic, or root vegetables using dedicated utensils. Ask our staff anytime for today’s Jain-friendly dishes.",
  },
  {
    icon: MapPin,
    title: "Opposite Agra Fort",
    body: `Walk-in friendly right across from Agra Fort Gate, just a ${RESTAURANT_INFO.metroWalkTime} from ${RESTAURANT_INFO.metroStation}.`,
  },
];

export function WhyShripatiSection() {
  return (
    <section
      aria-labelledby="why-heading"
      className="bg-[#16100B] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
            WHY SHRIPATI DWARKADHISH
          </p>
          <h2
            id="why-heading"
            className="mt-2 font-display text-[30px] leading-[1.15] sm:text-[44px] sm:leading-[1.1] font-bold text-[#FAF3E3]"
          >
            Honest vegetarian dining built on trust
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="p-6 hover:-translate-y-0.5 hover:border-[#F0C465]/45"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5AA42]/15 border border-[#E5AA42]/30 text-[#F0C465]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-[22px] sm:text-[26px] leading-[1.2] font-bold text-[#FAF3E3]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[16px] leading-[1.65] text-[#DFD2BE]">
                  {item.body}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
