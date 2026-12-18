import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import SiteSettings from "@/models/SiteSettings";

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Always allow admin, API and maintenance pages.
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/api") ||
    pathname === "/maintenance" ||
    pathname === "/robots.txt" ||
    pathname === "/sitemap.xml"
  ) {
    return NextResponse.next();
  }

  // Allow static assets to load during maintenance.
  if (
    pathname.startsWith("/_next/") ||
    pathname === "/favicon.ico" ||
    /\.[a-zA-Z0-9]+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  try {
    await connectDB();

    const settings = await SiteSettings.findOne({ key: "main" })
      .select("maintenanceMode")
      .lean();

    if (settings?.maintenanceMode) {
      return NextResponse.redirect(new URL("/maintenance", request.url));
    }
  } catch (error) {
    // Fail open if MongoDB is temporarily unavailable.
    console.error("Maintenance check failed:", error);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
