import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Restaurant } from "@/types/restaurant";

type LocationProps = {
  restaurant: Restaurant;
};

export default function Location({ restaurant }: LocationProps) {
  const MUSA_PLACE_ID = "ChIJAx7CXgCnJTkRFNNFH85Ejss";

  const mapQuery =
    restaurant.latitude != null && restaurant.longitude != null
      ? `${restaurant.latitude},${restaurant.longitude}`
      : `place_id:${MUSA_PLACE_ID}`;

  const mapsUrl =
    restaurant.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      mapQuery,
    )}`;
  const openingHours = restaurant.openingHours || [];

  return (
    <section className="bg-brand-surface py-24 sm:py-32">
      <Container>
        {/* HEADER */}

        <div className="mb-12">
          <SectionHeading
            eyebrow="Find MUSA"
            title="We look forward to welcoming you."
            description="Planning a visit? Find our location, check our opening hours and get in touch with our team."
          />
        </div>

        {/* MAIN CONTENT */}

        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-brand-bg lg:grid-cols-[0.9fr_1.1fr]">
          {/* CONTACT INFORMATION */}

          <div className="p-7 sm:p-10 lg:p-12">
            <div className="space-y-8">
              {/* ADDRESS */}

              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                  Visit Us
                </p>

                <p className="mt-3 max-w-sm text-sm leading-8 text-brand-ivory">
                  {restaurant.address || "Our address will be available soon."}
                </p>
              </div>

              {/* PHONE */}

              {restaurant.phone && (
                <div className="border-t border-white/10 pt-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                    Call Us
                  </p>

                  <a
                    href={`tel:${restaurant.phone.replace(/\s/g, "")}`}
                    className="mt-3 inline-block text-sm text-brand-ivory transition hover:text-brand-gold"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              )}

              {/* EMAIL */}

              {restaurant.email && (
                <div className="border-t border-white/10 pt-7">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                    Email
                  </p>

                  <a
                    href={`mailto:${restaurant.email}`}
                    className="mt-3 inline-block break-all text-sm text-brand-ivory transition hover:text-brand-gold"
                  >
                    {restaurant.email}
                  </a>
                </div>
              )}

              {/* OPENING HOURS */}

              <div className="border-t border-white/10 pt-7">
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                  Opening Hours
                </p>

                {openingHours.length > 0 ? (
                  <div className="mt-5 space-y-4">
                    {openingHours.map((hour) => (
                      <div
                        key={hour.day}
                        className="flex items-center justify-between gap-4 text-xs"
                      >
                        <span className="text-brand-muted">{hour.day}</span>

                        <span
                          className={
                            hour.isClosed ? "text-red-400" : "text-brand-ivory"
                          }
                        >
                          {hour.isClosed
                            ? "Closed"
                            : `${hour.open} – ${hour.close}`}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 text-sm text-brand-muted">
                    Please contact us for current opening hours.
                  </p>
                )}
              </div>

              {/* DIRECTIONS */}

              <div className="border-t border-white/10 pt-7">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-brand-gold px-7 py-3 text-xs font-bold uppercase tracking-wider text-brand-bg transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold-light"
                >
                  Get Directions
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* GOOGLE MAP */}

          <div className="relative min-h-[350px] overflow-hidden border-t border-white/10 bg-brand-bg lg:min-h-[650px] lg:border-l lg:border-t-0">
            <iframe
              title={`${restaurant.name} Google Maps location`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 grayscale-[35%]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
