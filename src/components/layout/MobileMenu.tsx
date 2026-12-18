"use client";

import { useState } from "react";
import Link from "next/link";

type MobileMenuProps = {
  restaurantName: string;
  whatsapp?: string;
};

const navigation = [
  { label: "Home", href: "/" },
  { label: "Our Menu", href: "/menu" },
  { label: "Our Story", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function MobileMenu({ restaurantName }: MobileMenuProps) {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <div className="lg:hidden">
      {/* MENU TOGGLE */}

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close navigation" : "Open navigation"}
        aria-expanded={open}
        className="relative z-[60] flex size-11 items-center justify-center rounded-full border border-white/10 text-brand-ivory transition duration-300 hover:border-brand-gold/50 hover:text-brand-gold"
      >
        {open ? (
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      {/* MOBILE NAVIGATION */}

      <div
        className={`fixed inset-x-0 top-[76px] z-50 border-b border-white/10 bg-[#090909] px-6 shadow-2xl transition-all duration-300 ${
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-3 opacity-0 pointer-events-none"
        }`}
      >
        <div className="mx-auto max-w-lg py-7">
          {/* BRAND */}

          <div className="mb-6 border-b border-white/10 pb-6">
            <p className="font-display text-2xl text-brand-ivory">
              {restaurantName}
            </p>

            <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-brand-gold">
              A Taste Worth Gathering For
            </p>
          </div>

          {/* LINKS */}

          <nav className="flex flex-col">
            {navigation.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                style={{
                  transitionDelay: open ? `${index * 45}ms` : "0ms",
                }}
                className={`flex items-center justify-between border-b border-white/5 py-4 text-sm transition duration-300 hover:translate-x-1 hover:text-brand-gold ${
                  open
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-3 opacity-0"
                }`}
              >
                <span className="text-brand-ivory">{item.label}</span>

                <span className="text-brand-gold">→</span>
              </Link>
            ))}
          </nav>

          {/* MENU CTA */}

          <Link
            href="/menu"
            onClick={closeMenu}
            className="mt-7 flex min-h-12 items-center justify-center rounded-full bg-brand-gold text-xs font-bold uppercase tracking-[0.15em] text-brand-bg transition hover:bg-brand-gold-light active:scale-95"
          >
            Explore Our Menu →
          </Link>
        </div>
      </div>

      {/* BACKDROP */}

      {open && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}
    </div>
  );
}
