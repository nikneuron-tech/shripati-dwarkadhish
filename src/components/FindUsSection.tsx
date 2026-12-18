import { useState } from "react";
import { MapPin, Navigation, Copy, Phone, Train } from "lucide-react";
import { Button, Card } from "@/components/ui/primitives";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { copyToClipboard } from "@/lib/whatsapp";
import { trackEvent } from "@/lib/analytics";

const DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export function FindUsSection() {
  const [mapInteractive, setMapInteractive] = useState(false);
  const [copied, setCopied] = useState(false);
  const todayName = DAYS[new Date().getDay()];

  const handleCopy = async () => {
    const ok = await copyToClipboard(
      `${RESTAURANT_INFO.name}, ${RESTAURANT_INFO.canonicalAddress}`
    );
    if (ok) {
      trackEvent("directions_click", { method: "copy" });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      id="location"
      aria-labelledby="find-us-heading"
      className="bg-[#16100B] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
            FIND US
          </p>
          <h2
            id="find-us-heading"
            className="mt-2 font-display text-[30px] leading-[1.15] sm:text-[44px] sm:leading-[1.1] font-bold text-[#FAF3E3]"
          >
            Opposite Agra Fort, beside the Metro
          </h2>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Left: Tap-to-load Map Card */}
          <div className="lg:col-span-6">
            <Card className="overflow-hidden h-full min-h-[340px] flex flex-col">
              {mapInteractive ? (
                <iframe
                  title="Shripati Dwarkadhish Location Map"
                  src="https://www.google.com/maps?q=Shripati+Dwarkadhish+Opposite+Agra+Fort+Rakabganj+Agra&output=embed"
                  className="w-full flex-1 min-h-[340px] border-0"
                  loading="lazy"
                />
              ) : (
                <div className="relative flex-1 min-h-[340px] bg-[#0E0A07] flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                  <img
                    src="/images/real/metro-fort.webp"
                    alt="Agra Fort and Metro Station view from Shripati Dwarkadhish"
                    width={640}
                    height={360}
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover opacity-45"
                  />
                  <div className="hero-night-scrim absolute inset-0" />
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E5AA42]/20 border border-[#F0C465]/40 text-[#F0C465]">
                      <MapPin className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-display text-2xl font-bold text-[#FAF3E3]">
                      {RESTAURANT_INFO.name}
                    </p>
                    <p className="mt-1 max-w-xs text-sm text-[#DFD2BE]">
                      {RESTAURANT_INFO.canonicalAddress}
                    </p>
                    <Button
                      onClick={() => setMapInteractive(true)}
                      variant="primary"
                      size="md"
                      className="mt-5"
                    >
                      Tap to load interactive map
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Right: Walking Route, Hours Table, Actions */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="p-6 space-y-4">
              <div className="flex items-start gap-2.5">
                <Train className="mt-1 h-5 w-5 text-[#F0C465] shrink-0" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-[22px] font-bold text-[#FAF3E3]">
                    3-Step Walk from {RESTAURANT_INFO.metroStation}
                  </h3>
                  <ol className="mt-2 list-decimal pl-4 space-y-1.5 text-sm text-[#DFD2BE]">
                    <li>Exit from <strong className="text-[#FAF3E3]">Exit Gate 1</strong> towards Agra Fort Main Gate.</li>
                    <li>Walk 180m along Rakabganj Road facing the red sandstone walls.</li>
                    <li>Spot our illuminated Dwarkadhish facade directly opposite Agra Fort.</li>
                  </ol>
                </div>
              </div>

              <div className="border-t border-[#E5AA42]/20 pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#F0C465] mb-2">
                  Opening Hours
                </p>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                  {DAYS.map((day) => {
                    const isToday = day === todayName;
                    return (
                      <div
                        key={day}
                        className={`flex justify-between py-1 ${
                          isToday
                            ? "font-bold text-[#F0C465]"
                            : "text-[#DFD2BE]"
                        }`}
                      >
                        <span>{day}</span>
                        <span className="tabular-nums">7:00 AM – 12:00 AM</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="https://maps.google.com/?q=Shripati+Dwarkadhish+Opposite+Agra+Fort+Rakabganj+Agra"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("directions_click", { method: "google_maps" })}
                  className="btn-gold-gradient inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[#1A1108]"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Open in Maps
                </a>
                <Button variant="secondary" size="md" onClick={handleCopy}>
                  <Copy className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
                  {copied ? "Copied!" : "Copy Address"}
                </Button>
                <a
                  href={RESTAURANT_INFO.phoneHref}
                  onClick={() => trackEvent("directions_click", { method: "call" })}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#E5AA42]/45 bg-[#140E09] px-4 text-sm font-semibold text-[#FAF3E3] hover:border-[#F0C465]"
                >
                  <Phone className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
                  Call
                </a>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
