import AdminLayout from "@/components/admin/AdminLayout";
import SettingsForm from "./SettingsForm";
import { requireAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Website Settings | MUSA Admin",
};

export default async function SettingsPage() {
  await requireAdmin();

  return (
    <AdminLayout>
      <div className="mx-auto max-w-5xl">
        <div className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-gold">
            Configuration
          </p>

          <h1 className="mt-3 font-display text-4xl text-brand-ivory sm:text-5xl">
            Website Settings
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-brand-muted">
            Control your website visibility, search engine information and
            general website preferences from one place.
          </p>
        </div>

        <SettingsForm />
      </div>
    </AdminLayout>
  );
}
