import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";

const DEFAULT_SETTINGS = {
  key: "main",
  defaultTitle: "MUSA Cafe & Restaurant | Layyah",
  metaDescription:
    "Discover delicious Pakistani, BBQ, cafe and continental food at MUSA Cafe & Restaurant in Layyah.",
  keywords: "MUSA Cafe, Restaurant in Layyah, BBQ, Pakistani Food",
  siteUrl: "https://musa-cafe-layyah.vercel.app",
  allowIndexing: true,
  maintenanceMode: false,
};

export async function GET() {
  try {
    await requireAdmin();
    await connectDB();

    const settings = await SiteSettings.findOneAndUpdate(
      { key: "main" },
      { $setOnInsert: DEFAULT_SETTINGS },
      {
        upsert: true,
        new: true,
        setDefaultsOnInsert: true,
      },
    ).lean();

    return NextResponse.json({
      success: true,
      data: settings,
    });
  } catch (error) {
    console.error("Settings GET error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to load website settings.",
      },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
    await connectDB();

    const body = await request.json();

    const {
      defaultTitle,
      metaDescription,
      keywords,
      siteUrl,
      allowIndexing,
      maintenanceMode,
    } = body;

    if (
      typeof defaultTitle !== "string" ||
      !defaultTitle.trim() ||
      typeof metaDescription !== "string" ||
      typeof keywords !== "string" ||
      typeof siteUrl !== "string"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Please provide valid website information.",
        },
        { status: 400 },
      );
    }

    if (
      typeof allowIndexing !== "boolean" ||
      typeof maintenanceMode !== "boolean"
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid website preferences.",
        },
        { status: 400 },
      );
    }

    let normalizedUrl: URL;

    try {
      normalizedUrl = new URL(siteUrl.trim());

      if (
        !["http:", "https:"].includes(normalizedUrl.protocol) ||
        normalizedUrl.username ||
        normalizedUrl.password
      ) {
        throw new Error("Invalid URL");
      }
    } catch {
      return NextResponse.json(
        {
          success: false,
          message: "Please enter a valid website URL.",
        },
        { status: 400 },
      );
    }

    const settings = await SiteSettings.findOneAndUpdate(
      { key: "main" },
      {
        $set: {
          defaultTitle: defaultTitle.trim(),
          metaDescription: metaDescription.trim(),
          keywords: keywords.trim(),
          siteUrl: normalizedUrl.origin,
          allowIndexing,
          maintenanceMode,
        },
        $setOnInsert: {
          key: "main",
        },
      },
      {
        upsert: true,
        new: true,
        runValidators: true,
        setDefaultsOnInsert: true,
      },
    ).lean();

    return NextResponse.json({
      success: true,
      message: "Website settings saved successfully.",
      data: settings,
    });
  } catch (error) {
    console.error("Settings PUT error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to save website settings.",
      },
      { status: 500 },
    );
  }
}
