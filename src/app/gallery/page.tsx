import type { Metadata } from "next";
import Image from "next/image";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import { musaRestaurant } from "@/data/restaurant";

import { connectDB } from "@/lib/mongodb";
import Gallery from "@/models/Gallery";
import RestaurantModel from "@/models/Restaurant";

import type { Restaurant } from "@/types/restaurant";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Gallery | MUSA Cafe & Restaurant",
  description:
    "Explore food photography, restaurant interiors and memorable dining experiences at MUSA Cafe & Restaurant in Layyah.",
};

export default async function GalleryPage() {
  await connectDB();

  const [restaurantData, galleryData] = await Promise.all([
    RestaurantModel.findOne({
      key: "main",
      isActive: true,
    }).lean(),

    Gallery.find({
      isActive: true,
    })
      .sort({
        sortOrder: 1,
        createdAt: -1,
      })
      .lean(),
  ]);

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

  const gallery = galleryData.map((item) => ({
    id: item._id.toString(),
    title: item.title,
    category: item.category,
    description: item.description || "",
    image: item.image || "",
  }));

  return (
    <>
      <Navbar restaurant={restaurant} />

      <main className="overflow-hidden bg-brand-bg pt-[76px]">
        {/* HERO */}

        <section className="relative border-b border-white/5 py-24 sm:py-32 lg:py-40">
          {restaurant.coverImage && (
            <Image
              src={restaurant.coverImage}
              alt={`${restaurant.name} restaurant`}
              fill
              priority
              unoptimized
              sizes="100vw"
              className="object-cover opacity-20"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/70 via-brand-bg/90 to-brand-bg" />

          <Container className="relative">
            <SectionHeading
              eyebrow={`${restaurant.name} Photography`}
              title="A glimpse of the experience."
              description={
                restaurant.description ||
                "Discover our food, atmosphere and the moments that make dining memorable."
              }
              align="center"
            />

            <p className="mt-8 text-center text-[10px] uppercase tracking-[0.3em] text-brand-gold">
              {gallery.length}{" "}
              {gallery.length === 1 ? "Photograph" : "Photographs"}
            </p>
          </Container>
        </section>

        {/* GALLERY */}

        <section className="py-16 sm:py-24">
          <Container>
            {gallery.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-brand-surface px-6 py-20 text-center">
                <span className="font-display text-6xl text-brand-gold/20">
                  M
                </span>

                <h2 className="mt-6 font-display text-3xl text-brand-ivory">
                  Our gallery is coming soon.
                </h2>

                <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-brand-muted">
                  We are preparing photographs of our signature dishes,
                  restaurant atmosphere and dining experience.
                </p>
              </div>
            ) : (
              <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                {gallery.map((item, index) => (
                  <article
                    key={item.id}
                    className="group mb-5 break-inside-avoid overflow-hidden rounded-2xl border border-white/[0.08] bg-brand-surface transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/30"
                  >
                    <div className="relative overflow-hidden bg-brand-bg">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={`${item.title} - ${restaurant.name}`}
                          width={900}
                          height={1100}
                          unoptimized
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="flex aspect-[4/5] items-center justify-center">
                          <span className="font-display text-7xl text-brand-gold/20">
                            M
                          </span>
                        </div>
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80" />

                      <div className="absolute left-5 top-5">
                        <span className="rounded-full border border-brand-gold/30 bg-brand-bg/80 px-4 py-2 text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold backdrop-blur-md">
                          {item.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h2 className="font-display text-2xl text-brand-ivory transition-colors duration-300 group-hover:text-brand-gold">
                        {item.title}
                      </h2>

                      {item.description && (
                        <p className="mt-3 text-xs leading-6 text-brand-muted">
                          {item.description}
                        </p>
                      )}

                      <div className="mt-5 h-px w-8 bg-brand-gold/50 transition-all duration-500 group-hover:w-16" />
                    </div>
                  </article>
                ))}
              </div>
            )}
          </Container>
        </section>

        {/* CALL TO ACTION */}

        <section className="border-t border-white/5 bg-brand-surface py-20 sm:py-24">
          <Container>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                Experience MUSA
              </p>

              <h2 className="mt-5 font-display text-4xl text-brand-ivory sm:text-5xl">
                Your next memorable meal starts here.
              </h2>

              <p className="mt-5 text-sm leading-7 text-brand-muted">
                Explore our menu and discover something worth sharing.
              </p>

              <a
                href="/menu"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-brand-gold px-8 text-xs font-bold uppercase tracking-wider text-brand-bg transition hover:bg-brand-gold-light"
              >
                Explore Our Menu →
              </a>
            </div>
          </Container>
        </section>
      </main>

      <Footer restaurant={restaurant} />

      <MobileActionBar restaurant={restaurant} />
    </>
  );
}
