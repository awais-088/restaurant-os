import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import MobileMenu from "@/components/layout/MobileMenu";
import type { Restaurant } from "@/types/restaurant";

type NavbarProps = {
  restaurant: Restaurant;
};

export default function Navbar({ restaurant }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-white/5 bg-brand-bg/80 backdrop-blur-xl">
        <Container>
          <nav className="flex h-[76px] items-center justify-between gap-3">
            {/* LOGO + RESTAURANT NAME */}
            <Link
              href="/"
              className="group flex min-w-0 flex-1 items-center gap-2 sm:gap-3"
              aria-label={`${restaurant.name} home`}
            >
              {restaurant.logo ? (
                <Image
                  src={restaurant.logo}
                  alt={`${restaurant.name} logo`}
                  width={44}
                  height={44}
                  unoptimized
                  className="size-10 shrink-0 rounded-full object-contain sm:size-11"
                />
              ) : (
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-gold/40">
                  <span className="font-display text-xl text-brand-gold">
                    {restaurant.name.charAt(0)}
                  </span>
                </div>
              )}

              {/* ALWAYS VISIBLE ON MOBILE AND DESKTOP */}
              <div className="min-w-0">
                <p className="truncate font-display text-base leading-tight text-brand-ivory sm:text-xl">
                  {restaurant.name}
                </p>

                <p className="mt-1 truncate text-[7px] uppercase tracking-[0.18em] text-brand-muted sm:text-[8px] sm:tracking-[0.3em]">
                  {restaurant.tagline || "Cafe & Restaurant"}
                </p>
              </div>
            </Link>

            {/* DESKTOP NAVIGATION */}
            <div className="hidden items-center gap-8 lg:flex">
              <Link
                href="/"
                className="text-sm text-brand-ivory hover:text-brand-gold"
              >
                Home
              </Link>

              <Link
                href="/menu"
                className="text-sm text-brand-muted hover:text-brand-gold"
              >
                Menu
              </Link>

              <Link
                href="/about"
                className="text-sm text-brand-muted hover:text-brand-gold"
              >
                Our Story
              </Link>

              <Link
                href="/gallery"
                className="text-sm text-brand-muted hover:text-brand-gold"
              >
                Gallery
              </Link>

              <Link
                href="/contact"
                className="text-sm text-brand-muted hover:text-brand-gold"
              >
                Contact
              </Link>

              <Link
                href="/menu"
                className="rounded-full bg-brand-gold px-5 py-3 text-xs font-bold uppercase tracking-wider text-brand-bg hover:bg-brand-gold-light"
              >
                Order Now
              </Link>
            </div>

            {/* MOBILE MENU */}
            <div className="shrink-0">
              <MobileMenu
                restaurantName={restaurant.name}
                whatsapp={restaurant.whatsapp}
              />
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
