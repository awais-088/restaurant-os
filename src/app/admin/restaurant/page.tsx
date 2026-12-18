import AdminLayout from "@/components/admin/AdminLayout";
import RestaurantForm from "./RestaurantForm";
import { requireAdmin } from "@/lib/auth";

export const metadata = {
  title: "Restaurant Management | MUSA Cafe",
  description: "Manage MUSA Cafe restaurant information.",
};

export const dynamic = "force-dynamic";

export default async function RestaurantPage() {
  await requireAdmin();

  return (
    <AdminLayout>
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Page Heading */}

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">
            Restaurant Management
          </p>

          <h1 className="mt-3 font-display text-4xl text-brand-ivory sm:text-5xl">
            Your Restaurant.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-muted">
            Manage your restaurant identity, branding, contact information,
            location, opening hours and social media links from one central
            place.
          </p>
        </div>

        {/* Restaurant Form */}

        <RestaurantForm />
      </div>
    </AdminLayout>
  );
}
