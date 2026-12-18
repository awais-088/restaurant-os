import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import type { Restaurant } from "@/types/restaurant";

type FooterProps = {
  restaurant: Restaurant;
};

export default function Footer({ restaurant }: FooterProps) {
  const socialLinks = [
    {
      name: "Facebook",
      url: restaurant.socialLinks?.facebook,
    },
    {
      name: "Instagram",
      url: restaurant.socialLinks?.instagram,
    },
    {
      name: "TikTok",
      url: restaurant.socialLinks?.tiktok,
    },
    {
      name: "YouTube",
      url: restaurant.socialLinks?.youtube,
    },
  ].filter((item) => item.url?.trim());

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#090909] pb-24 lg:pb-0">
      <Container>
        {/* MAIN FOOTER */}

        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:py-20">
          {/* BRAND */}

          <div>
            <Link
              href="/"
              aria-label={`${restaurant.name} homepage`}
              className="group inline-flex items-center gap-4"
            >
              {restaurant.logo ? (
                <Image
                  src={restaurant.logo}
                  alt={`${restaurant.name} logo`}
                  width={64}
                  height={64}
                  unoptimized
                  className="size-14 rounded-full border border-brand-gold/30 bg-white/5 object-contain p-1 transition duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="flex size-14 items-center justify-center rounded-full border border-brand-gold/40 bg-brand-gold/5">
                  <span className="font-display text-3xl text-brand-gold">
                    {restaurant.name.charAt(0)}
                  </span>
                </div>
              )}

              <div>
                <p className="font-display text-2xl text-brand-ivory transition group-hover:text-brand-gold">
                  {restaurant.name}
                </p>

                <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-brand-muted">
                  {restaurant.tagline || "Cafe & Restaurant"}
                </p>
              </div>
            </Link>

            <p className="mt-7 max-w-sm text-sm leading-8 text-brand-muted">
              {restaurant.description}
            </p>

            {/* SOCIAL LINKS */}

            {socialLinks.length > 0 && (
              <div className="mt-8">
                <p className="text-[9px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                  Follow Our Journey
                </p>

                <div className="mt-4 flex flex-wrap gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow ${restaurant.name} on ${social.name}`}
                      className="rounded-full border border-white/10 px-4 py-2.5 text-xs text-brand-muted transition duration-300 hover:border-brand-gold/50 hover:bg-brand-gold/10 hover:text-brand-gold"
                    >
                      {social.name}
                      <span className="ml-2">↗</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* EXPLORE */}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
              Explore
            </p>

            <div className="mt-6 flex flex-col gap-4 text-sm text-brand-muted">
              {[
                { label: "Home", href: "/" },
                { label: "Our Menu", href: "/menu" },
                { label: "Our Story", href: "/about" },
                { label: "Gallery", href: "/gallery" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit transition duration-300 hover:translate-x-1 hover:text-brand-gold"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* CONTACT */}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
              Visit Us
            </p>

            <div className="mt-6 space-y-6">
              {restaurant.address && (
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-brand-muted">
                    Our Location
                  </p>

                  <p className="mt-2 text-sm leading-7 text-brand-ivory">
                    {restaurant.address}
                  </p>
                </div>
              )}

              {restaurant.phone && (
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-brand-muted">
                    Call Us
                  </p>

                  <a
                    href={`tel:${restaurant.phone}`}
                    className="mt-2 block text-sm text-brand-ivory transition hover:text-brand-gold"
                  >
                    {restaurant.phone}
                  </a>
                </div>
              )}

              {restaurant.email && (
                <div>
                  <p className="text-[9px] uppercase tracking-[0.2em] text-brand-muted">
                    Email
                  </p>

                  <a
                    href={`mailto:${restaurant.email}`}
                    className="mt-2 block break-all text-sm text-brand-ivory transition hover:text-brand-gold"
                  >
                    {restaurant.email}
                  </a>
                </div>
              )}

              <Link
                href="/contact"
                className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold transition hover:gap-5"
              >
                Get Directions
                <span>→</span>
              </Link>
            </div>
          </div>
        </div>

        {/* COPYRIGHT */}

        <div className="flex flex-col gap-4 border-t border-white/10 py-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-[10px] tracking-wider text-brand-muted">
            © {currentYear} {restaurant.name}. All rights reserved.
          </p>

          <p className="text-[10px] uppercase tracking-[0.2em] text-brand-muted">
            Crafted with care in Layyah, Pakistan.
          </p>
        </div>
      </Container>
    </footer>
  );
}
