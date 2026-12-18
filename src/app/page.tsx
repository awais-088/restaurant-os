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

import { reviews } from "@/data/home";
import { musaRestaurant } from "@/data/restaurant";

import { connectDB } from "@/lib/mongodb";

import Deal from "@/models/Deal";
import Gallery from "@/models/Gallery";
import MenuItem from "@/models/MenuItem";
import MenuCategory from "@/models/MenuCategory";
import RestaurantModel from "@/models/Restaurant";

import type { Restaurant } from "@/types/restaurant";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function Home() {
  await connectDB();

  const [restaurantData, deal, gallery, featuredDishData] = await Promise.all([
    RestaurantModel.findOne({ key: "main" }).lean(),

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

  // Map MongoDB restaurant data to frontend Restaurant type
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

  const galleryItems = gallery.map((item) => ({
    id: item._id.toString(),
    title: item.title,
    category: item.category,
    image: item.image,
  }));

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

  return (
    <>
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
