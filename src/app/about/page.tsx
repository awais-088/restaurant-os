import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

import { connectDB } from "@/lib/mongodb";
import RestaurantModel from "@/models/Restaurant";
import MenuCategory from "@/models/MenuCategory";

import { musaRestaurant } from "@/data/restaurant";
import type { Restaurant } from "@/types/restaurant";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Our Story | MUSA Cafe & Restaurant",
  description:
    "Discover MUSA Cafe & Restaurant in Layyah, explore our dining experience, cuisine and restaurant philosophy.",
};

export default async function AboutPage() {
  await connectDB();

  const [restaurantData, categoryData] = await Promise.all([
    RestaurantModel.findOne({
      key: "main",
      isActive: true,
    }).lean(),

    MenuCategory.find({
      isActive: true,
    })
      .sort({
        sortOrder: 1,
        createdAt: 1,
      })
      .lean(),
  ]);

  // Restaurant data from MongoDB
  const restaurant: Restaurant = restaurantData
    ? {
        id: restaurantData._id.toString(),
        name: restaurantData.name,
        slug: restaurantData.slug,

        tagline: restaurantData.tagline || "",
        description: restaurantData.description || "",

        logo: restaurantData.logo || "",
        coverImage: restaurantData.coverImage || "",

        phone: restaurantData.phone || "",
        whatsapp: restaurantData.whatsapp || "",
        email: restaurantData.email || "",

        address: restaurantData.address || "",
        city: restaurantData.city || "",
        country: restaurantData.country || "",

        latitude: restaurantData.latitude,
        longitude: restaurantData.longitude,

        googleMapsUrl: restaurantData.googleMapsUrl || "",

        openingHours: (restaurantData.openingHours || []).map((hour) => ({
          day: hour.day,
          open: hour.open,
          close: hour.close,
          isClosed: hour.isClosed,
        })),

        socialLinks: {
          facebook: restaurantData.socialLinks?.facebook || "",
          instagram: restaurantData.socialLinks?.instagram || "",
          tiktok: restaurantData.socialLinks?.tiktok || "",
          youtube: restaurantData.socialLinks?.youtube || "",
        },

        isActive: restaurantData.isActive,
      }
    : musaRestaurant;

  const categories = categoryData.map((category) => ({
    id: category._id.toString(),
    name: category.name,
    description: category.description || "",
  }));

  const socialLinks = [
    {
      name: "Facebook",
      url: restaurant.socialLinks?.facebook,
    },
    {
      name: "Instagram",
      url: restaurant.socialLinks?.instagram,
    },
    {
      name: "TikTok",
      url: restaurant.socialLinks?.tiktok,
    },
    {
      name: "YouTube",
      url: restaurant.socialLinks?.youtube,
    },
  ].filter((social) => social.url?.trim());

  const mapsUrl =
    restaurant.googleMapsUrl ||
    (restaurant.latitude != null && restaurant.longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${restaurant.latitude},${restaurant.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          restaurant.address || restaurant.name,
        )}`);

  return (
    <>
      <Navbar restaurant={restaurant} />

      <main className="overflow-hidden bg-brand-bg pt-[76px]">
        {/* HERO */}

        <section className="relative flex min-h-[65vh] items-center justify-center overflow-hidden border-b border-white/5">
          {restaurant.coverImage && (
            <Image
              src={restaurant.coverImage}
              alt={`${restaurant.name} restaurant`}
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover"
            />
          )}

          <div className="absolute inset-0 bg-brand-bg/75" />

          <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/30 to-brand-bg/50" />

          <Container className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-4xl text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-brand-gold sm:text-xs">
                Discover {restaurant.name}
              </p>

              <h1 className="mt-7 font-display text-5xl leading-[1.05] text-brand-ivory sm:text-7xl lg:text-8xl">
                A place for
                <span className="block text-brand-gold">good moments.</span>
              </h1>

              <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-white/65 sm:text-base">
                {restaurant.description ||
                  restaurant.tagline ||
                  "Good food, welcoming surroundings and moments worth sharing."}
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Button href="/menu">Explore Our Menu</Button>

                <Button href="/contact" variant="secondary">
                  Get In Touch
                </Button>
              </div>

              <p className="mt-10 text-[9px] uppercase tracking-[0.35em] text-white/45">
                {restaurant.city || "Layyah"}
                {restaurant.country ? ` · ${restaurant.country}` : ""}
              </p>
            </div>
          </Container>
        </section>

        {/* OUR PHILOSOPHY */}

        <section className="py-24 sm:py-32">
          <Container>
            <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
              <div className="relative">
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-brand-surface">
                  {restaurant.coverImage ? (
                    <Image
                      src={restaurant.coverImage}
                      alt={`${restaurant.name} dining experience`}
                      fill
                      unoptimized
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <span className="font-display text-[12rem] text-brand-gold/15">
                        {restaurant.name.charAt(0)}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                  <div className="absolute bottom-7 left-7">
                    <p className="font-display text-3xl text-white">
                      {restaurant.name}
                    </p>
                    <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-white/70">
                      {restaurant.tagline || "A place to gather"}
                    </p>
                  </div>
                </div>

                <div className="absolute -bottom-5 -right-4 -z-10 h-32 w-32 rounded-full border border-brand-gold/20" />
              </div>

              <div>
                <SectionHeading
                  eyebrow="Our Philosophy"
                  title="Good food brings people together."
                  description="Every restaurant experience begins with a simple idea: create a welcoming place where people can enjoy food and spend meaningful time together."
                />

                <p className="mt-7 text-sm leading-8 text-brand-muted">
                  {restaurant.description ||
                    `${restaurant.name} brings together a variety of dining choices in ${restaurant.city || "Layyah"}.`}
                </p>

                <p className="mt-5 text-sm leading-8 text-brand-muted">
                  From traditional favorites to modern cafe selections, our aim
                  is to offer something enjoyable for different tastes and
                  occasions.
                </p>

                <div className="mt-9">
                  <Button href="/menu" variant="secondary">
                    Discover Our Food
                  </Button>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* CUISINE CATEGORIES FROM MONGODB */}

        <section className="bg-brand-surface py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Explore Our Cuisine"
              title="A variety of flavours."
              description="Explore the different food categories available at our restaurant."
              align="center"
            />

            {categories.length > 0 ? (
              <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((category, index) => (
                  <article
                    key={category.id}
                    className="group rounded-2xl border border-white/[0.08] bg-brand-bg p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/30 sm:p-8"
                  >
                    <span className="text-[10px] font-semibold tracking-[0.25em] text-brand-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <h3 className="mt-10 font-display text-2xl text-brand-ivory transition-colors duration-300 group-hover:text-brand-gold">
                      {category.name}
                    </h3>

                    {category.description && (
                      <p className="mt-4 text-xs leading-6 text-brand-muted">
                        {category.description}
                      </p>
                    )}

                    <div className="mt-7 h-px w-9 bg-brand-gold/50 transition-all duration-500 group-hover:w-16" />
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-12 text-center text-sm text-brand-muted">
                Our cuisine categories are being updated. Please visit our menu
                to explore available dishes.
              </p>
            )}

            <div className="mt-12 text-center">
              <Button href="/menu">View Complete Menu</Button>
            </div>
          </Container>
        </section>

        {/* RESTAURANT INFORMATION */}

        <section className="py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Visit MUSA"
              title="We look forward to welcoming you."
              description="Find our restaurant, get in touch and plan your next visit."
            />

            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {/* LOCATION */}

              <article className="rounded-2xl border border-white/10 bg-brand-surface p-7 sm:p-8">
                <span className="text-xs uppercase tracking-[0.2em] text-brand-gold">
                  Location
                </span>

                <h3 className="mt-7 font-display text-2xl text-brand-ivory">
                  Find Us
                </h3>

                <p className="mt-4 min-h-14 text-sm leading-7 text-brand-muted">
                  {restaurant.address || "Location details coming soon."}
                </p>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-block text-xs font-bold uppercase tracking-wider text-brand-gold transition hover:text-brand-gold-light"
                >
                  Get Directions →
                </a>
              </article>

              {/* CONTACT */}

              <article className="rounded-2xl border border-white/10 bg-brand-surface p-7 sm:p-8">
                <span className="text-xs uppercase tracking-[0.2em] text-brand-gold">
                  Contact
                </span>

                <h3 className="mt-7 font-display text-2xl text-brand-ivory">
                  Get In Touch
                </h3>

                <div className="mt-4 space-y-3 text-sm text-brand-muted">
                  {restaurant.phone && (
                    <a
                      href={`tel:${restaurant.phone.replace(/\s/g, "")}`}
                      className="block transition hover:text-brand-gold"
                    >
                      {restaurant.phone}
                    </a>
                  )}

                  {restaurant.email && (
                    <a
                      href={`mailto:${restaurant.email}`}
                      className="block break-all transition hover:text-brand-gold"
                    >
                      {restaurant.email}
                    </a>
                  )}

                  {restaurant.whatsapp && (
                    <a
                      href={`https://wa.me/${restaurant.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block transition hover:text-brand-gold"
                    >
                      Contact via WhatsApp
                    </a>
                  )}

                  {!restaurant.phone &&
                    !restaurant.email &&
                    !restaurant.whatsapp && <p>Contact details coming soon.</p>}
                </div>
              </article>

              {/* OPENING HOURS */}

              <article className="rounded-2xl border border-white/10 bg-brand-surface p-7 sm:p-8">
                <span className="text-xs uppercase tracking-[0.2em] text-brand-gold">
                  Opening Hours
                </span>

                <h3 className="mt-7 font-display text-2xl text-brand-ivory">
                  Plan Your Visit
                </h3>

                {restaurant.openingHours?.length ? (
                  <div className="mt-5 space-y-3">
                    {restaurant.openingHours.map((hour) => (
                      <div
                        key={hour.day}
                        className="flex justify-between gap-3 border-b border-white/5 pb-3 text-xs"
                      >
                        <span className="text-brand-muted">{hour.day}</span>

                        <span className="text-right text-brand-ivory">
                          {hour.isClosed
                            ? "Closed"
                            : `${hour.open} – ${hour.close}`}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-5 text-sm text-brand-muted">
                    Please contact us for current opening hours.
                  </p>
                )}
              </article>
            </div>
          </Container>
        </section>

        {/* SOCIAL MEDIA */}

        {socialLinks.length > 0 && (
          <section className="border-t border-white/10 bg-brand-surface py-16">
            <Container>
              <div className="flex flex-col items-center justify-between gap-7 text-center sm:flex-row sm:text-left">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                    Stay Connected
                  </p>

                  <h2 className="mt-3 font-display text-3xl text-brand-ivory">
                    Follow {restaurant.name}
                  </h2>
                </div>

                <div className="flex flex-wrap justify-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/10 px-5 py-3 text-xs text-brand-muted transition duration-300 hover:border-brand-gold/40 hover:text-brand-gold"
                    >
                      {social.name} ↗
                    </a>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}
      </main>

      <Footer restaurant={restaurant} />

      <MobileActionBar restaurant={restaurant} />
    </>
  );
}
