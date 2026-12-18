"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  {
    label: "Overview",
    href: "/admin/dashboard",
    icon: "◈",
  },
  {
    label: "Menu",
    href: "/admin/menu",
    icon: "▤",
  },
  {
    label: "Categories",
    href: "/admin/categories",
    icon: "▦",
  },
  {
    label: "Deals",
    href: "/admin/deals",
    icon: "✧",
  },
  {
    label: "Gallery",
    href: "/admin/gallery",
    icon: "▧",
  },
  {
    label: "Restaurant",
    href: "/admin/restaurant",
    icon: "⌂",
  },
  {
    label: "Settings",
    href: "/admin/settings",
    icon: "⚙",
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const navigationLinks = (mobile = false) =>
    navigation.map((item) => {
      const active = isActive(item.href);

      return (
        <Link
          key={item.href}
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={() => {
            if (mobile) setMobileOpen(false);
          }}
          className={`group relative flex items-center gap-4 overflow-hidden rounded-xl px-4 py-3.5 text-sm transition-all duration-300 ${
            active
              ? "bg-brand-gold text-brand-bg shadow-lg shadow-brand-gold/10"
              : "text-brand-muted hover:bg-white/5 hover:text-brand-ivory"
          }`}
        >
          <span
            className={`text-lg transition-transform duration-300 ${
              active ? "scale-110" : "group-hover:scale-110"
            }`}
          >
            {item.icon}
          </span>

          <span className="font-medium">{item.label}</span>

          {active && <span className="ml-auto text-xs">→</span>}
        </Link>
      );
    });

  return (
    <>
      {/* DESKTOP SIDEBAR */}

      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-white/10 bg-brand-surface lg:flex">
        <div className="border-b border-white/10 px-6 py-7">
          <div className="font-display text-3xl text-brand-ivory">MUSA</div>

          <p className="mt-1 text-[9px] uppercase tracking-[0.3em] text-brand-muted">
            RestaurantOS Admin
          </p>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 px-3 text-[9px] font-bold uppercase tracking-[0.25em] text-brand-muted/60">
            Workspace
          </p>

          <nav className="space-y-2">{navigationLinks()}</nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-6">
          <p className="text-[9px] uppercase tracking-[0.2em] text-brand-muted">
            Restaurant Management
          </p>

          <p className="mt-2 text-xs text-brand-ivory">
            MUSA Cafe & Restaurant
          </p>

          <p className="mt-1 text-[10px] text-brand-muted">Layyah, Pakistan</p>
        </div>
      </aside>

      {/* MOBILE MENU BUTTON */}

      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        aria-label="Open admin navigation"
        aria-expanded={mobileOpen}
        className="fixed right-4 top-4 z-[70] flex size-11 items-center justify-center rounded-xl border border-white/10 bg-brand-surface text-brand-ivory shadow-xl transition hover:border-brand-gold/40 hover:text-brand-gold lg:hidden"
      >
        <span className="text-xl">☰</span>
      </button>

      {/* MOBILE OVERLAY */}

      {mobileOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* MOBILE SIDEBAR */}

      <aside
        aria-label="Admin navigation"
        aria-hidden={!mobileOpen}
        className={`fixed inset-y-0 left-0 z-[90] flex w-[285px] flex-col border-r border-white/10 bg-brand-surface shadow-2xl transition-transform duration-300 ease-out lg:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-7">
          <div>
            <div className="font-display text-3xl text-brand-ivory">MUSA</div>

            <p className="mt-1 text-[9px] uppercase tracking-[0.25em] text-brand-muted">
              RestaurantOS Admin
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            aria-label="Close admin navigation"
            className="flex size-10 items-center justify-center rounded-full border border-white/10 text-xl text-brand-muted transition hover:border-brand-gold/40 hover:text-brand-gold"
          >
            ×
          </button>
        </div>

        <div className="p-5">
          <p className="mb-4 px-3 text-[9px] font-bold uppercase tracking-[0.25em] text-brand-muted/60">
            Workspace
          </p>

          <nav className="space-y-2">{navigationLinks(true)}</nav>
        </div>

        <div className="mt-auto border-t border-white/10 p-6">
          <p className="text-[9px] uppercase tracking-[0.2em] text-brand-muted">
            MUSA Cafe & Restaurant
          </p>

          <p className="mt-2 text-xs text-brand-muted">Layyah, Pakistan</p>
        </div>
      </aside>
    </>
  );
}
