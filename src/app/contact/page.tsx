import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

import { musaRestaurant } from "@/data/restaurant";
import { connectDB } from "@/lib/mongodb";
import RestaurantModel from "@/models/Restaurant";
import type { Restaurant } from "@/types/restaurant";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Contact | MUSA Cafe & Restaurant",
  description:
    "Visit MUSA Cafe & Restaurant in Layyah. Get directions, call us or place an order through WhatsApp.",
};

// Verified Google Maps Place ID for MUSA Cafe & Restaurant, Layyah.
const MUSA_PLACE_ID = "ChIJAx7CXgCnJTkRFNNFH85Ejss";

async function getRestaurant(): Promise<Restaurant> {
  await connectDB();

  const data = await RestaurantModel.findOne({
    key: "main",
    isActive: true,
  }).lean();

  if (!data) return musaRestaurant;

  return {
    id: data._id.toString(),
    name: data.name,
    slug: data.slug,
    tagline: data.tagline || "",
    description: data.description || "",
    logo: data.logo || "",
    coverImage: data.coverImage || "",
    phone: data.phone || "",
    whatsapp: data.whatsapp || "",
    email: data.email || "",
    address: data.address || "",
    city: data.city || "",
    country: data.country || "",
    latitude: data.latitude,
    longitude: data.longitude,
    googleMapsUrl: data.googleMapsUrl || "",
    openingHours: (data.openingHours || []).map((hour) => ({
      day: hour.day,
      open: hour.open,
      close: hour.close,
      isClosed: hour.isClosed,
    })),
    socialLinks: {
      facebook: data.socialLinks?.facebook || "",
      instagram: data.socialLinks?.instagram || "",
      tiktok: data.socialLinks?.tiktok || "",
      youtube: data.socialLinks?.youtube || "",
    },
    isActive: data.isActive,
  };
}

export default async function ContactPage() {
  const restaurant = await getRestaurant();

  const mapQuery =
    restaurant.latitude != null && restaurant.longitude != null
      ? `${restaurant.latitude},${restaurant.longitude}`
      : `place_id:${MUSA_PLACE_ID}`;

  const mapsUrl =
    restaurant.googleMapsUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      mapQuery,
    )}`;

  const phoneNumber = restaurant.phone?.replace(/[^\d+]/g, "");

  const whatsappNumber = restaurant.whatsapp?.replace(/\D/g, "");

  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        `Hello ${restaurant.name}, I would like to place an order.`,
      )}`
    : undefined;

  return (
    <>
      <Navbar restaurant={restaurant} />

      <main className="bg-brand-bg pt-[76px]">
        <section className="py-20 sm:py-28">
          <Container>
            <SectionHeading
              eyebrow="Get In Touch"
              title="Come visit us."
              description={`We would love to welcome you to ${restaurant.name}. Find our location or get in touch with our team.`}
              align="center"
            />

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {/* LOCATION */}
              <div className="group rounded-2xl border border-white/10 bg-brand-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-gold/40">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Visit Us
                </span>

                <h2 className="mt-6 font-display text-2xl text-brand-ivory">
                  Our Location
                </h2>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-brand-muted">
                  {restaurant.address || "Contact us for our location."}
                </p>

                <div className="mt-6">
                  <Button href={mapsUrl} variant="secondary">
                    Get Directions
                  </Button>
                </div>
              </div>

              {/* PHONE */}
              <div className="group rounded-2xl border border-white/10 bg-brand-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-gold/40">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Call Us
                </span>

                <h2 className="mt-6 font-display text-2xl text-brand-ivory">
                  Talk to Us
                </h2>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-brand-muted">
                  Have a question or need assistance? Our team is happy to help.
                </p>

                {phoneNumber ? (
                  <div className="mt-6">
                    <Button href={`tel:${phoneNumber}`} variant="secondary">
                      Call Restaurant
                    </Button>
                  </div>
                ) : (
                  <p className="mt-6 text-sm text-brand-muted">
                    Phone number coming soon.
                  </p>
                )}
              </div>

              {/* WHATSAPP */}
              <div className="group rounded-2xl border border-brand-gold/20 bg-brand-surface p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-gold/50">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                  Order
                </span>

                <h2 className="mt-6 font-display text-2xl text-brand-ivory">
                  WhatsApp
                </h2>

                <p className="mt-3 min-h-[72px] text-sm leading-7 text-brand-muted">
                  Want to enjoy your favourite food? Send an order directly to
                  us.
                </p>

                <div className="mt-6">
                  {whatsappUrl ? (
                    <Button href={whatsappUrl}>Order on WhatsApp</Button>
                  ) : (
                    <p className="text-sm text-brand-muted">
                      WhatsApp contact coming soon.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* MAP SECTION */}
        <section className="border-t border-white/5 bg-brand-surface py-16 sm:py-20">
          <Container>
            <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
                  Find Us
                </p>

                <h2 className="mt-3 font-display text-3xl text-brand-ivory sm:text-4xl">
                  Visit {restaurant.name}
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-brand-muted">
                  {restaurant.address}
                </p>
              </div>

              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-gold/40 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-brand-gold transition hover:bg-brand-gold hover:text-brand-bg"
              >
                Open in Google Maps ↗
              </a>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-brand-bg shadow-2xl">
              <iframe
                title={`${restaurant.name} location on Google Maps`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  mapQuery,
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-[380px] w-full border-0 sm:h-[480px] lg:h-[560px]"
              />
            </div>
          </Container>
        </section>
      </main>

      <Footer restaurant={restaurant} />
      <MobileActionBar restaurant={restaurant} />
    </>
  );
}
