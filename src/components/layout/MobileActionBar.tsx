import Link from "next/link";
import type { Restaurant } from "@/types/restaurant";

type MobileActionBarProps = {
  restaurant: Restaurant;
};

export default function MobileActionBar({ restaurant }: MobileActionBarProps) {
  const mapsUrl =
    restaurant.googleMapsUrl ||
    (restaurant.latitude != null && restaurant.longitude != null
      ? `https://www.google.com/maps/search/?api=1&query=${restaurant.latitude},${restaurant.longitude}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          restaurant.address || restaurant.name,
        )}`);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#090909]/95 px-3 py-2 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
        {/* CALL */}

        <a
          href={restaurant.phone ? `tel:${restaurant.phone}` : "/contact"}
          className="flex min-h-12 flex-col items-center justify-center rounded-xl text-brand-muted transition hover:bg-white/5 hover:text-brand-gold"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
          </svg>

          <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider">
            Call
          </span>
        </a>

        {/* MENU */}

        <Link
          href="/menu"
          className="flex min-h-12 flex-col items-center justify-center rounded-xl bg-brand-gold text-brand-bg shadow-lg shadow-brand-gold/10 transition hover:bg-brand-gold-light active:scale-95"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 6h18M3 12h18M3 18h18" />
          </svg>

          <span className="mt-1 text-[9px] font-bold uppercase tracking-wider">
            View Menu
          </span>
        </Link>

        {/* DIRECTIONS */}

        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-12 flex-col items-center justify-center rounded-xl text-brand-muted transition hover:bg-white/5 hover:text-brand-gold"
        >
          <svg
            width="19"
            height="19"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>

          <span className="mt-1 text-[9px] font-semibold uppercase tracking-wider">
            Directions
          </span>
        </a>
      </div>
    </div>
  );
}
