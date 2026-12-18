import type { Metadata } from "next";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";

import MenuExperience from "@/components/menu/MenuExperience";

import { connectDB } from "@/lib/mongodb";
import RestaurantModel from "@/models/Restaurant";

import { musaRestaurant } from "@/data/restaurant";
import type { Restaurant } from "@/types/restaurant";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Menu | MUSA Cafe & Restaurant",
  description:
    "Explore delicious Pakistani food, BBQ, fast food and cafe favorites at MUSA Cafe & Restaurant in Layyah.",
};

export default async function MenuPage() {
  await connectDB();

  const restaurantData = await RestaurantModel.findOne({
    key: "main",
    isActive: true,
  }).lean();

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

  return (
    <>
      <Navbar restaurant={restaurant} />

      <main className="min-h-screen bg-brand-bg pt-[76px]">
        {/* MENU INTRODUCTION */}

        <section className="relative overflow-hidden border-b border-white/10 py-20 sm:py-28">
          <div className="pointer-events-none absolute left-1/2 top-0 -z-0 size-[400px] -translate-x-1/2 rounded-full bg-brand-gold/[0.06] blur-[120px]" />

          <Container>
            <div className="relative">
              <SectionHeading
                eyebrow="Discover Our Menu"
                title="Something delicious awaits."
                description="Explore our selection of carefully prepared dishes, from traditional Pakistani favorites to BBQ, fast food and cafe classics."
                align="center"
              />

              <div className="mt-9 flex justify-center">
                <div className="h-px w-20 bg-brand-gold/60" />
              </div>

              <p className="mt-5 text-center text-[9px] uppercase tracking-[0.3em] text-brand-muted">
                {restaurant.name}
                {restaurant.city ? ` · ${restaurant.city}` : ""}
              </p>
            </div>
          </Container>
        </section>

        {/* MENU EXPERIENCE */}

        <section id="menu-items" className="scroll-mt-24 py-16 sm:py-24">
          <Container>
            <MenuExperience whatsapp={restaurant.whatsapp} />
          </Container>
        </section>
      </main>

      <Footer restaurant={restaurant} />

      <MobileActionBar restaurant={restaurant} />
    </>
  );
}
