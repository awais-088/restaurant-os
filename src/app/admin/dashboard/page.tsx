import Link from "next/link";

import AdminLayout from "@/components/admin/AdminLayout";
import { requireAdmin } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";

import MenuItem from "@/models/MenuItem";
import MenuCategory from "@/models/MenuCategory";
import Deal from "@/models/Deal";
import Gallery from "@/models/Gallery";

import { musaRestaurant } from "@/data/restaurant";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | MUSA Cafe & Restaurant",
};

export default async function AdminDashboardPage() {
  await requireAdmin();
  await connectDB();

  const [
    totalMenuItems,
    availableMenuItems,
    totalCategories,
    activeDeals,
    totalGallery,
    featuredItems,
    recentItems,
  ] = await Promise.all([
    MenuItem.countDocuments(),

    MenuItem.countDocuments({ isAvailable: true }),

    MenuCategory.countDocuments({ isActive: true }),

    Deal.countDocuments({ isActive: true }),

    Gallery.countDocuments({ isActive: true }),

    MenuItem.countDocuments({
      isAvailable: true,
      isFeatured: true,
    }),

    MenuItem.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select("name price isAvailable isFeatured")
      .lean(),
  ]);

  const stats = [
    {
      label: "Total Menu Items",
      value: totalMenuItems,
      detail: `${availableMenuItems} currently available`,
      icon: "🍽",
      href: "/admin/menu",
    },
    {
      label: "Categories",
      value: totalCategories,
      detail: "Active menu categories",
      icon: "▤",
      href: "/admin/categories",
    },
    {
      label: "Active Deals",
      value: activeDeals,
      detail: "Current promotions",
      icon: "✦",
      href: "/admin/deals",
    },
    {
      label: "Gallery Photos",
      value: totalGallery,
      detail: "Published photographs",
      icon: "▧",
      href: "/admin/gallery",
    },
    {
      label: "Featured Dishes",
      value: featuredItems,
      detail: "Signature menu items",
      icon: "★",
      href: "/admin/menu",
    },
    {
      label: "Unavailable Items",
      value: totalMenuItems - availableMenuItems,
      detail: "Currently hidden from ordering",
      icon: "◷",
      href: "/admin/menu",
    },
  ];

  const actions = [
    {
      title: "Manage Menu",
      description: "Add dishes, update prices and manage availability.",
      icon: "🍽",
      href: "/admin/menu",
    },
    {
      title: "Categories",
      description: "Organize your menu into food categories.",
      icon: "▤",
      href: "/admin/categories",
    },
    {
      title: "Manage Deals",
      description: "Create and update restaurant promotions.",
      icon: "✦",
      href: "/admin/deals",
    },
    {
      title: "Manage Gallery",
      description: "Update restaurant and food photographs.",
      icon: "▧",
      href: "/admin/gallery",
    },
    {
      title: "Restaurant Profile",
      description: "Update contact details, location and opening hours.",
      icon: "⌂",
      href: "/admin/restaurant",
    },
    {
      title: "Website Settings",
      description: "Manage website configuration and preferences.",
      icon: "⚙",
      href: "/admin/settings",
    },
  ];

  return (
    <AdminLayout>
      <div className="mx-auto max-w-[1500px] space-y-10">
        {/* HERO / WELCOME */}
        <section className="relative isolate overflow-hidden rounded-3xl border border-brand-gold/20 bg-brand-surface p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-28 -z-10 size-80 rounded-full bg-brand-gold/10 blur-[90px] animate-pulse" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 -z-10 size-72 rounded-full bg-brand-gold/5 blur-[90px]" />

          <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl animate-[fadeInUp_0.7s_ease-out_both]">
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />

                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                  RestaurantOS / Overview
                </p>
              </div>

              <h1 className="mt-5 font-display text-4xl leading-tight text-brand-ivory sm:text-5xl lg:text-6xl">
                Welcome back.
                <span className="block text-brand-gold">
                  {musaRestaurant.name}
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-7 text-brand-muted sm:text-base">
                Your restaurant, your business, your control. Manage your menu,
                promotions, gallery and restaurant information from one
                centralized dashboard.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/admin/menu"
                  className="rounded-full bg-brand-gold px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-bg transition duration-300 hover:-translate-y-1 hover:bg-brand-gold-light hover:shadow-[0_8px_25px_rgba(201,164,92,0.2)]"
                >
                  Manage Menu →
                </Link>

                <Link
                  href="/"
                  target="_blank"
                  className="rounded-full border border-white/10 px-6 py-3 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-ivory transition duration-300 hover:-translate-y-1 hover:border-brand-gold/50 hover:text-brand-gold"
                >
                  Visit Website ↗
                </Link>
              </div>
            </div>

            {/* BRAND MARK */}

            <div className="hidden shrink-0 items-center justify-center lg:flex">
              <div className="group flex size-48 items-center justify-center rounded-full border border-brand-gold/20 bg-brand-bg/40 shadow-[0_0_60px_rgba(201,164,92,0.06)] transition duration-700 hover:rotate-12 hover:scale-105">
                <div className="flex size-36 items-center justify-center rounded-full border border-brand-gold/40">
                  <span className="font-display text-8xl text-brand-gold/80">
                    M
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS */}

        <section>
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                Business Analytics
              </p>

              <h2 className="mt-2 font-display text-3xl text-brand-ivory">
                Your restaurant at a glance.
              </h2>
            </div>

            <span className="hidden text-[10px] uppercase tracking-widest text-brand-muted sm:block">
              Live database statistics
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {stats.map((stat, index) => (
              <Link
                key={stat.label}
                href={stat.href}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-brand-surface p-6 transition-all duration-500 hover:-translate-y-2 hover:rotate-[0.5deg] hover:border-brand-gold/40 hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)] animate-[fadeInUp_0.6s_ease-out_both]"
                style={{
                  animationDelay: `${index * 90}ms`,
                }}
              >
                <div className="absolute -right-8 -top-8 size-28 rounded-full bg-brand-gold/5 blur-2xl transition duration-500 group-hover:bg-brand-gold/15" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted">
                      {stat.label}
                    </p>

                    <p className="mt-6 font-display text-5xl text-brand-ivory transition duration-300 group-hover:text-brand-gold">
                      {stat.value}
                    </p>

                    <p className="mt-2 text-xs text-brand-muted">
                      {stat.detail}
                    </p>
                  </div>

                  <div className="flex size-12 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-bg text-xl text-brand-gold transition duration-500 group-hover:rotate-12 group-hover:scale-110">
                    {stat.icon}
                  </div>
                </div>

                <div className="mt-6 h-px w-8 bg-brand-gold/40 transition-all duration-500 group-hover:w-full" />
              </Link>
            ))}
          </div>
        </section>

        {/* QUICK ACTIONS */}

        <section>
          <div className="mb-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
              Management Center
            </p>

            <h2 className="mt-2 font-display text-3xl text-brand-ivory">
              Everything in one place.
            </h2>

            <p className="mt-3 text-sm text-brand-muted">
              Quickly access the tools you need to manage your restaurant.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {actions.map((action, index) => (
              <Link
                key={action.title}
                href={action.href}
                className="group flex gap-5 rounded-2xl border border-white/10 bg-brand-surface p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/40 hover:bg-brand-surface-light hover:shadow-xl animate-[fadeInUp_0.7s_ease-out_both]"
                style={{
                  animationDelay: `${index * 80}ms`,
                }}
              >
                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-brand-gold/20 bg-brand-bg text-2xl transition duration-500 group-hover:rotate-6 group-hover:scale-110 group-hover:border-brand-gold/50">
                  {action.icon}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-2xl text-brand-ivory transition group-hover:text-brand-gold">
                    {action.title}
                  </h3>

                  <p className="mt-2 text-xs leading-6 text-brand-muted">
                    {action.description}
                  </p>

                  <span className="mt-4 inline-block text-[9px] font-bold uppercase tracking-[0.2em] text-brand-gold transition group-hover:translate-x-2">
                    Open Section →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* BOTTOM INFORMATION */}

        <section className="grid gap-5 lg:grid-cols-2">
          {/* RESTAURANT PROFILE */}

          <div className="rounded-2xl border border-white/10 bg-brand-surface p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
              Business Profile
            </p>

            <h3 className="mt-3 font-display text-3xl text-brand-ivory">
              {musaRestaurant.name}
            </h3>

            <p className="mt-2 text-xs text-brand-muted">
              {musaRestaurant.tagline}
            </p>

            <div className="my-6 h-px bg-white/10" />

            <div className="space-y-4 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-brand-muted">Phone</span>
                <span className="text-brand-ivory">{musaRestaurant.phone}</span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-brand-muted">WhatsApp</span>
                <span className="text-brand-ivory">
                  {musaRestaurant.whatsapp}
                </span>
              </div>

              <div>
                <p className="text-brand-muted">Address</p>
                <p className="mt-2 leading-6 text-brand-ivory">
                  {musaRestaurant.address}
                </p>
              </div>
            </div>

            <Link
              href="/admin/restaurant"
              className="mt-7 inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold transition hover:translate-x-1"
            >
              Update Restaurant Profile →
            </Link>
          </div>

          {/* WEBSITE STATUS */}

          <div className="rounded-2xl border border-white/10 bg-brand-surface p-7">
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
              Website Operations
            </p>

            <h3 className="mt-3 font-display text-3xl text-brand-ivory">
              System overview.
            </h3>

            <div className="my-6 h-px bg-white/10" />

            <div className="space-y-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-brand-ivory">Restaurant website</p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Public website availability
                  </p>
                </div>

                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                  Configured
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-brand-ivory">WhatsApp ordering</p>
                  <p className="mt-1 text-xs text-brand-muted">
                    Customer ordering channel
                  </p>
                </div>

                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                  Configured
                </span>
              </div>

              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-brand-ivory">Database</p>
                  <p className="mt-1 text-xs text-brand-muted">
                    MongoDB restaurant records
                  </p>
                </div>

                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider text-emerald-400">
                  Connected
                </span>
              </div>
            </div>

            <Link
              href="/admin/settings"
              className="mt-7 inline-block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold transition hover:translate-x-1"
            >
              Website Settings →
            </Link>
          </div>
        </section>

        {/* RECENT MENU ITEMS */}

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-brand-surface">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-6 sm:px-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
                Latest Updates
              </p>

              <h3 className="mt-2 font-display text-3xl text-brand-ivory">
                Recent menu items.
              </h3>
            </div>

            <Link
              href="/admin/menu"
              className="rounded-full border border-brand-gold/30 px-5 py-2.5 text-[9px] font-bold uppercase tracking-wider text-brand-gold transition hover:bg-brand-gold hover:text-brand-bg"
            >
              View All →
            </Link>
          </div>

          {recentItems.length > 0 ? (
            <div className="divide-y divide-white/5">
              {recentItems.map((item) => (
                <div
                  key={item._id.toString()}
                  className="flex flex-wrap items-center justify-between gap-4 px-6 py-5 transition hover:bg-white/[0.02] sm:px-8"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex size-11 items-center justify-center rounded-xl border border-brand-gold/20 bg-brand-bg text-lg text-brand-gold">
                      M
                    </div>

                    <div>
                      <p className="text-sm font-medium text-brand-ivory">
                        {item.name}
                      </p>

                      <p className="mt-1 text-xs text-brand-muted">
                        Rs. {item.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    {item.isFeatured && (
                      <span className="rounded-full border border-brand-gold/20 bg-brand-gold/10 px-3 py-1 text-[9px] font-bold uppercase text-brand-gold">
                        Featured
                      </span>
                    )}

                    <span
                      className={`rounded-full px-3 py-1 text-[9px] font-bold uppercase ${
                        item.isAvailable
                          ? "bg-emerald-500/10 text-emerald-400"
                          : "bg-red-500/10 text-red-400"
                      }`}
                    >
                      {item.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center text-sm text-brand-muted">
              No menu items have been added yet.
            </div>
          )}
        </section>

        {/* FOOTER */}

        <footer className="border-t border-white/10 py-6 text-center">
          <p className="font-display text-xl text-brand-gold">MUSA</p>

          <p className="mt-2 text-[9px] uppercase tracking-[0.25em] text-brand-muted">
            RestaurantOS · Management Dashboard
          </p>
        </footer>
      </div>
    </AdminLayout>
  );
}
