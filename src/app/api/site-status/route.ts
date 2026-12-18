import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    await connectDB();

    const settings = await SiteSettings.findOne({ key: "main" })
      .select("maintenanceMode")
      .lean();

    return NextResponse.json(
      {
        success: true,
        maintenanceMode: settings?.maintenanceMode ?? false,
      },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate",
        },
      },
    );
  } catch (error) {
    console.error("Site status error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to check website status." },
      { status: 500 },
    );
  }
}
