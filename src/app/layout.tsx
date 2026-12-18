import type { Metadata } from "next";
import "./globals.css";
import { bodyFont, displayFont } from "./fonts";
import { getSiteSettings } from "@/lib/site-settings";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();

  const siteUrl = new URL(settings.siteUrl);

  const title = settings.defaultTitle;
  const description = settings.metaDescription;

  return {
    metadataBase: siteUrl,

    title: {
      default: title,
      template: `%s | MUSA Cafe & Restaurant`,
    },

    description,

    keywords: settings.keywords
      .split(",")
      .map((keyword: string) => keyword.trim())
      .filter(Boolean),

    robots: {
      index: settings.allowIndexing && !settings.maintenanceMode,
      follow: settings.allowIndexing && !settings.maintenanceMode,

      googleBot: {
        index: settings.allowIndexing && !settings.maintenanceMode,
        follow: settings.allowIndexing && !settings.maintenanceMode,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",
      locale: "en_PK",
      siteName: "MUSA Cafe & Restaurant",
      title,
      description,
      url: siteUrl.toString(),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${bodyFont.variable} ${displayFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
