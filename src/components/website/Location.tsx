import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Restaurant } from "@/types/restaurant";

type LocationProps = {
  restaurant: Restaurant;
};

export default function Location({ restaurant }: LocationProps) {
  const mapsUrl =
    restaurant.googleMapsUrl ||
    (restaurant.latitude != null && restaurant.longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${restaurant.latitude},${restaurant.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          restaurant.address || restaurant.name,
        )}`);

  const mapQuery =
    restaurant.latitude != null && restaurant.longitude != null
      ? `${restaurant.latitude},${restaurant.longitude}`
      : restaurant.address || restaurant.name;

  return (
    <section className="bg-brand-surface py-24 sm:py-32">
      <Container>
        <div className="grid overflow-hidden rounded-3xl border border-white/5 bg-brand-bg lg:grid-cols-2">
          <div className="p-8 sm:p-12 lg:p-14">
            <SectionHeading
              eyebrow="Find Us"
              title="Your table is waiting."
              description={`Visit ${restaurant.name} for food, conversation and a dining experience worth sharing.`}
            />

            <div className="mt-10 space-y-6">
              <div>
                <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                  Address
                </p>

                <p className="mt-2 text-sm leading-7 text-brand-muted">
                  {restaurant.address || "Address coming soon"}
                </p>
              </div>

              {restaurant.phone && (
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                    Phone
                  </p>

                  <a
                    href={`tel:${restaurant.phone.replace(/\s/g, "")}`}
                    className="mt-2 block text-sm text-brand-ivory hover:text-brand-gold"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              )}

              {restaurant.openingHours?.length ? (
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                    Opening Hours
                  </p>

                  <div className="mt-3 space-y-2">
                    {restaurant.openingHours.map((hour) => (
                      <div
                        key={hour.day}
                        className="flex justify-between gap-4 text-xs"
                      >
                        <span className="text-brand-muted">{hour.day}</span>

                        <span className="text-brand-ivory">
                          {hour.isClosed
                            ? "Closed"
                            : `${hour.open} – ${hour.close}`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-9">
              <Button href={mapsUrl}>Get Directions</Button>
            </div>
          </div>

          <div className="relative min-h-[360px] overflow-hidden border-t border-white/5 lg:border-l lg:border-t-0">
            <iframe
              title={`${restaurant.name} location`}
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 opacity-80 grayscale"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
