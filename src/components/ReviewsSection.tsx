import { Star, ExternalLink } from "lucide-react";
import { Badge, Card } from "@/components/ui/primitives";
import { GUEST_REVIEWS, RESTAURANT_INFO } from "@/data/restaurant";

function getInitials(name: string): string {
  return name
    .split(" ")
    .filter((p) => /^[A-Za-z]/.test(p))
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
}

export function ReviewsSection() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#0E0A07] py-14 sm:py-24 border-t border-[#E5AA42]/15"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[12px] sm:text-[13px] font-bold uppercase tracking-[0.16em] text-[#F0C465]">
              GUEST REVIEWS
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-4">
              <span className="tabular-nums font-display text-[56px] leading-none font-bold text-gold-gradient">
                {RESTAURANT_INFO.rating}
              </span>
              <div>
                <div className="flex items-center gap-1" aria-label="4.7 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-5 w-5 fill-[#F0C465] text-[#F0C465]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p id="reviews-heading" className="mt-1 text-sm font-semibold text-[#DFD2BE]">
                  Based on {RESTAURANT_INFO.totalRatings.toLocaleString()} Google ratings
                  ({RESTAURANT_INFO.writtenReviews.toLocaleString()} written reviews)
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Shripati+Dwarkadhish+Opposite+Agra+Fort+Agra"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[#E5AA42]/45 bg-[#1D150F] px-5 text-sm font-semibold text-[#FAF3E3] hover:border-[#F0C465] transition-colors"
          >
            Read all reviews on Google
            <ExternalLink className="h-4 w-4 text-[#F0C465]" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {GUEST_REVIEWS.map((rev) => (
            <Card key={rev.id} className="flex flex-col justify-between p-6">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E5AA42]/15 border border-[#E5AA42]/35 text-xs font-bold text-[#F0C465]">
                      {getInitials(rev.author)}
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[#FAF3E3]">{rev.author}</p>
                      <p className="text-[11px] text-[#B5A38C]">{rev.date}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{rev.tag}</Badge>
                </div>

                <div className="mt-4 flex items-center gap-0.5">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-[#F0C465] text-[#F0C465]"
                      aria-hidden="true"
                    />
                  ))}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#DFD2BE]">
                  &ldquo;{rev.text}&rdquo;
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
