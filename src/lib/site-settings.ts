import { connectDB } from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";

export const DEFAULT_SITE_SETTINGS = {
  key: "main",
  defaultTitle: "MUSA Cafe & Restaurant | Layyah",
  metaDescription:
    "Enjoy Pakistani food, BBQ, fast food and continental cuisine at MUSA Cafe & Restaurant in Layyah, Pakistan.",
  keywords:
    "MUSA Cafe, restaurant in Layyah, BBQ in Layyah, Pakistani food, cafe in Layyah",
  siteUrl: "https://musa-cafe-layyah.vercel.app",
  allowIndexing: true,
  maintenanceMode: false,
};

export async function getSiteSettings() {
  await connectDB();

  const settings = await SiteSettings.findOne({ key: "main" })
    .select(
      "defaultTitle metaDescription keywords siteUrl allowIndexing maintenanceMode",
    )
    .lean();

  return {
    ...DEFAULT_SITE_SETTINGS,
    ...(settings ?? {}),
  };
}
