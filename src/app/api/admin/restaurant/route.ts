import { NextResponse } from "next/server";

import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import Restaurant from "@/models/Restaurant";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

const SOCIAL_PLATFORMS = [
  "facebook",
  "instagram",
  "tiktok",
  "youtube",
] as const;

type OpeningHourInput = {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
};

type SocialLinksInput = {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
};

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === "string";
}

function isValidUrl(value: unknown): boolean {
  if (value === undefined || value === null || value === "") {
    return true;
  }

  if (typeof value !== "string") return false;
  if (!value.trim()) return true;

  try {
    const url = new URL(value);

    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidTime(value: string): boolean {
  if (!/^\d{2}:\d{2}$/.test(value)) return false;

  const [hours, minutes] = value.split(":").map(Number);

  return hours <= 23 && minutes <= 59;
}

function isValidCoordinate(
  value: unknown,
  min: number,
  max: number,
): value is number | null | undefined {
  return (
    value === undefined ||
    value === null ||
    (typeof value === "number" &&
      Number.isFinite(value) &&
      value >= min &&
      value <= max)
  );
}

function cleanString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

// ==========================================
// GET RESTAURANT
// ==========================================

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const restaurant = await Restaurant.findOne({
      key: "main",
    }).lean();

    return NextResponse.json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    console.error("Restaurant GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load restaurant profile.",
      },
      { status: 500 },
    );
  }
}

// ==========================================
// UPDATE RESTAURANT
// ==========================================

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    await connectDB();

    const body: unknown = await request.json();

    if (!isObject(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid request data.",
        },
        { status: 400 },
      );
    }

    const {
      name,
      slug,
      tagline,
      description,
      phone,
      whatsapp,
      email,
      address,
      city,
      country,
      latitude,
      longitude,
      logo,
      coverImage,
      googleMapsUrl,
      openingHours,
      socialLinks,
      isActive,
    } = body;

    // Required fields
    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof slug !== "string" ||
      !slug.trim()
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Restaurant name and slug are required.",
        },
        { status: 400 },
      );
    }

    // Text fields
    const stringFields = [
      tagline,
      description,
      phone,
      whatsapp,
      email,
      address,
      city,
      country,
      logo,
      coverImage,
      googleMapsUrl,
    ];

    if (!stringFields.every(isOptionalString)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid restaurant information.",
        },
        { status: 400 },
      );
    }

    // Status
    if (isActive !== undefined && typeof isActive !== "boolean") {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid restaurant status.",
        },
        { status: 400 },
      );
    }

    // Coordinates
    if (
      !isValidCoordinate(latitude, -90, 90) ||
      !isValidCoordinate(longitude, -180, 180)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid latitude or longitude.",
        },
        { status: 400 },
      );
    }

    // Narrow coordinates for Mongoose
    const latitudeValue = typeof latitude === "number" ? latitude : undefined;

    const longitudeValue =
      typeof longitude === "number" ? longitude : undefined;

    // URLs
    const urls = [logo, coverImage, googleMapsUrl];

    if (!urls.every(isValidUrl)) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid image and map URLs.",
        },
        { status: 400 },
      );
    }

    // Social links
    let validatedSocialLinks: SocialLinksInput = {};

    if (socialLinks !== undefined) {
      if (!isObject(socialLinks)) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid social media information.",
          },
          { status: 400 },
        );
      }

      const validSocialLinks = SOCIAL_PLATFORMS.every(
        (platform) =>
          isOptionalString(socialLinks[platform]) &&
          isValidUrl(socialLinks[platform]),
      );

      if (!validSocialLinks) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid social media URLs.",
          },
          { status: 400 },
        );
      }

      validatedSocialLinks = {
        facebook: cleanString(socialLinks.facebook),
        instagram: cleanString(socialLinks.instagram),
        tiktok: cleanString(socialLinks.tiktok),
        youtube: cleanString(socialLinks.youtube),
      };
    }

    // Opening hours
    if (!Array.isArray(openingHours) || openingHours.length !== 7) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide all seven opening hours.",
        },
        { status: 400 },
      );
    }

    const validHours: OpeningHourInput[] = [];

    for (const hour of openingHours) {
      if (
        !isObject(hour) ||
        typeof hour.day !== "string" ||
        typeof hour.open !== "string" ||
        typeof hour.close !== "string" ||
        typeof hour.isClosed !== "boolean" ||
        !DAYS.includes(hour.day as (typeof DAYS)[number]) ||
        !isValidTime(hour.open) ||
        !isValidTime(hour.close)
      ) {
        return NextResponse.json(
          {
            success: false,
            message: "Invalid opening hours.",
          },
          { status: 400 },
        );
      }

      validHours.push({
        day: hour.day,
        open: hour.open,
        close: hour.close,
        isClosed: hour.isClosed,
      });
    }

    const uniqueDays = new Set(validHours.map((hour) => hour.day));

    if (uniqueDays.size !== 7 || !DAYS.every((day) => uniqueDays.has(day))) {
      return NextResponse.json(
        {
          success: false,
          message: "All seven days must be provided exactly once.",
        },
        { status: 400 },
      );
    }

    // Slug
    const normalizedSlug = slug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");

    if (!normalizedSlug) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid restaurant slug.",
        },
        { status: 400 },
      );
    }

    // Find existing restaurant.
    // This also supports your old document without a key.
    const existingRestaurant =
      (await Restaurant.findOne({ key: "main" }).select("_id").lean()) ||
      (await Restaurant.findOne().sort({ createdAt: 1 }).select("_id").lean());

    // Check duplicate slug
    const duplicate = await Restaurant.findOne({
      slug: normalizedSlug,
      ...(existingRestaurant ? { _id: { $ne: existingRestaurant._id } } : {}),
    })
      .select("_id")
      .lean();

    if (duplicate) {
      return NextResponse.json(
        {
          success: false,
          message: "This restaurant slug is already in use.",
        },
        { status: 409 },
      );
    }

    // Prepare database data
    const updateData = {
      key: "main",

      name: name.trim(),
      slug: normalizedSlug,

      tagline: cleanString(tagline),
      description: cleanString(description),

      phone: cleanString(phone),
      whatsapp: cleanString(whatsapp),
      email: cleanString(email),

      address: cleanString(address),
      city: cleanString(city),
      country: cleanString(country),

      latitude: latitudeValue,
      longitude: longitudeValue,

      logo: cleanString(logo),
      coverImage: cleanString(coverImage),
      googleMapsUrl: cleanString(googleMapsUrl),

      openingHours: DAYS.map((day) => {
        const hour = validHours.find((entry) => entry.day === day)!;

        return {
          day,
          open: hour.open,
          close: hour.close,
          isClosed: hour.isClosed,
        };
      }),

      socialLinks: validatedSocialLinks,

      isActive: isActive !== false,
    };

    // Save existing document or create first document
    let restaurant;

    if (existingRestaurant) {
      restaurant = await Restaurant.findByIdAndUpdate(
        existingRestaurant._id,
        {
          $set: updateData,
        },
        {
          new: true,
          runValidators: true,
        },
      ).lean();
    } else {
      restaurant = await Restaurant.create(updateData);
    }

    return NextResponse.json({
      success: true,
      message: "Restaurant profile saved successfully.",
      data: restaurant,
    });
  } catch (error) {
    console.error("Restaurant PUT error:", error);

    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === 11000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Restaurant key or slug already exists.",
        },
        { status: 409 },
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to save restaurant profile.",
      },
      { status: 500 },
    );
  }
}
