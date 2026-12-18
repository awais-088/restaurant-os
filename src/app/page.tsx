import type { Metadata } from "next";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileActionBar from "@/components/layout/MobileActionBar";

import Hero from "@/components/website/Hero";
import Experience from "@/components/website/Experience";
import FeaturedDishes from "@/components/website/FeaturedDishes";
import FeaturedDeal from "@/components/website/FeaturedDeal";
import Story from "@/components/website/Story";
import GalleryPreview from "@/components/website/GalleryPreview";
import ReviewsPreview from "@/components/website/ReviewsPreview";
import Location from "@/components/website/Location";

import { musaRestaurant } from "@/data/restaurant";
import { reviews } from "@/data/home";

import { connectDB } from "@/lib/mongodb";
import { getSiteSettings } from "@/lib/site-settings";

import Deal from "@/models/Deal";
import Gallery from "@/models/Gallery";
import MenuItem from "@/models/MenuItem";
import MenuCategory from "@/models/MenuCategory";

export const dynamic = "force-dynamic";

// ============================================
// HOMEPAGE SEO METADATA
// ============================================

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const title = "MUSA Cafe & Restaurant in Layyah | Pakistani Food, BBQ & Cafe";

  const description =
    settings.metaDescription ||
    "Visit MUSA Cafe & Restaurant in Layyah, Pakistan. Enjoy delicious Pakistani cuisine, BBQ, fast food and continental dining.";

  return {
    title,
    description,

    alternates: {
      canonical: "/",
    },

    robots: {
      index: settings.allowIndexing && !settings.maintenanceMode,
      follow: settings.allowIndexing && !settings.maintenanceMode,
    },

    openGraph: {
      title,
      description,
      url: "/",
      siteName: "MUSA Cafe & Restaurant",
      locale: "en_PK",
      type: "website",
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// ============================================
// RESTAURANT STRUCTURED DATA
// ============================================

const dayMap: Record<string, string> = {
  Monday: "Monday",
  Tuesday: "Tuesday",
  Wednesday: "Wednesday",
  Thursday: "Thursday",
  Friday: "Friday",
  Saturday: "Saturday",
  Sunday: "Sunday",
};

function getRestaurantSchema() {
  const restaurant = musaRestaurant;

  const socialLinks = restaurant.socialLinks
    ? Object.values(restaurant.socialLinks).filter(
        (link): link is string =>
          typeof link === "string" && link.startsWith("https://"),
      )
    : [];

  const openingHoursSpecification = (restaurant.openingHours ?? [])
    .filter((hour) => !hour.isClosed)
    .filter((hour) => dayMap[hour.day] && hour.open && hour.close)
    .map((hour) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${dayMap[hour.day]}`,
      opens: hour.open,
      closes: hour.close,
    }));

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",

    "@id": `${process.env.NEXT_PUBLIC_SITE_URL || "https://musa-cafe-layyah.vercel.app"}/#restaurant`,

    name: restaurant.name,

    description: restaurant.description,

    url:
      process.env.NEXT_PUBLIC_SITE_URL || "https://musa-cafe-layyah.vercel.app",

    telephone: restaurant.phone,

    image: restaurant.coverImage || undefined,
    logo: restaurant.logo || undefined,

    address: restaurant.address,

    areaServed: {
      "@type": "City",
      name: "Layyah",
    },

    ...(restaurant.latitude != null && restaurant.longitude != null
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: restaurant.latitude,
            longitude: restaurant.longitude,
          },
        }
      : {}),

    servesCuisine: ["Pakistani", "Barbecue", "Fast Food", "Continental"],

    ...(openingHoursSpecification.length > 0
      ? { openingHoursSpecification }
      : {}),

    ...(socialLinks.length > 0 ? { sameAs: socialLinks } : {}),

    priceRange: "$$",
  };
}

// ============================================
// HOMEPAGE
// ============================================

export default async function Home() {
  const restaurant = musaRestaurant;

  await connectDB();

  const [deal, gallery, featuredDishData] = await Promise.all([
    Deal.findOne({
      isActive: true,
    })
      .sort({
        sortOrder: 1,
        createdAt: -1,
      })
      .lean(),

    Gallery.find({
      isActive: true,
    })
      .sort({
        sortOrder: 1,
        createdAt: -1,
      })
      .limit(4)
      .lean(),

    MenuItem.find({
      isAvailable: true,
      isFeatured: true,
    })
      .populate({
        path: "category",
        model: MenuCategory,
        select: "name",
      })
      .sort({
        sortOrder: 1,
        createdAt: -1,
      })
      .limit(3)
      .lean(),
  ]);

  // Featured deal
  const featuredDeal = deal
    ? {
        id: deal._id.toString(),
        title: deal.title,
        description: deal.description,
        price: deal.price,
        badge: deal.badge,
        image: deal.image,
        isActive: deal.isActive,
        sortOrder: deal.sortOrder,
      }
    : null;

  // Gallery
  const galleryItems = gallery.map((item) => ({
    id: item._id.toString(),
    title: item.title,
    category: item.category,
    image: item.image,
  }));

  // Featured dishes
  const featuredDishes = featuredDishData.map((dish) => {
    const category = dish.category as unknown as {
      name?: string;
    } | null;

    return {
      id: dish._id.toString(),
      name: dish.name,
      category: category?.name || "Signature",
      description: dish.description || "",
      image: dish.image || "",
      featured: dish.isFeatured,
    };
  });

  // Structured data
  const restaurantSchema = getRestaurantSchema();

  return (
    <>
      {/* Google Restaurant Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(restaurantSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar restaurant={restaurant} />

      <main>
        <Hero restaurant={restaurant} />

        <Experience />

        <FeaturedDishes dishes={featuredDishes} />

        {featuredDeal && (
          <FeaturedDeal deal={featuredDeal} whatsapp={restaurant.whatsapp} />
        )}

        <Story restaurant={restaurant} />

        <GalleryPreview items={galleryItems} />

        <ReviewsPreview reviews={reviews} />

        <Location restaurant={restaurant} />
      </main>

      <Footer restaurant={restaurant} />

      <MobileActionBar restaurant={restaurant} />
    </>
  );
}
