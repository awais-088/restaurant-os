import type { Restaurant } from "@/types/restaurant";

export const musaRestaurant: Restaurant = {
  id: "musa-layyah",
  name: "MUSA Cafe & Restaurant",
  slug: "musa-cafe-layyah",

  tagline: "A Taste Worth Gathering For",

  description:
    "A dining destination in Layyah serving Pakistani cuisine, BBQ, fast food, continental favorites and cafe-style refreshments.",

  phone: "03013777777",
  whatsapp: "923013777777",

  address: "03, Block A Housing Colony, Layyah, Punjab, Pakistan",

  city: "Layyah",
  country: "Pakistan",

  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=MUSA+Cafe+%26+Restaurant+Layyah",

  openingHours: [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ].map((day) => ({
    day,
    open: "10:30",
    close: "01:00",
    isClosed: false,
  })),

  socialLinks: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
  },

  isActive: true,
};
