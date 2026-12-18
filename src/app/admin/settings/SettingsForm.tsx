"use client";

import { useEffect, useState } from "react";

type SiteSettings = {
  defaultTitle: string;
  metaDescription: string;
  keywords: string;
  siteUrl: string;
  allowIndexing: boolean;
  maintenanceMode: boolean;
};

const initialSettings: SiteSettings = {
  defaultTitle: "MUSA Cafe & Restaurant | Layyah",
  metaDescription:
    "Discover delicious Pakistani, BBQ, cafe and continental food at MUSA Cafe & Restaurant in Layyah.",
  keywords: "MUSA Cafe, Restaurant in Layyah, BBQ, Pakistani Food",
  siteUrl: "https://musa-cafe-layyah.vercel.app",
  allowIndexing: true,
  maintenanceMode: false,
};

function SettingsCard({
  number,
  eyebrow,
  title,
  description,
  children,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-brand-surface p-6 transition-colors duration-300 hover:border-brand-gold/20 sm:p-8">
      <div className="mb-7">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          {number} / {eyebrow}
        </p>

        <h2 className="mt-3 font-display text-3xl text-brand-ivory">{title}</h2>

        <p className="mt-2 text-sm leading-6 text-brand-muted">{description}</p>
      </div>

      <div className="space-y-6">{children}</div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  textarea = false,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  textarea?: boolean;
  hint?: string;
}) {
  const className =
    "w-full rounded-xl border border-white/10 bg-brand-bg px-4 py-3.5 text-sm text-brand-ivory outline-none transition focus:border-brand-gold/60";

  return (
    <div>
      <label className="mb-2 block text-[10px] font-bold uppercase tracking-[0.2em] text-brand-muted">
        {label}
      </label>

      {textarea ? (
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          rows={4}
          className={`${className} resize-y`}
        />
      ) : (
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={className}
        />
      )}

      {hint && <p className="mt-2 text-xs text-brand-muted">{hint}</p>}
    </div>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-5 rounded-xl border border-white/10 bg-brand-bg p-4">
      <div>
        <p className="text-sm font-medium text-brand-ivory">{title}</p>
        <p className="mt-1 text-xs leading-5 text-brand-muted">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
          checked ? "bg-brand-gold" : "bg-white/20"
        }`}
      >
        <span
          className={`absolute top-1 size-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsForm() {
  const [form, setForm] = useState<SiteSettings>(initialSettings);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadSettings() {
      try {
        const response = await fetch("/api/admin/settings", {
          cache: "no-store",
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(result.message || "Unable to load settings.");
        }

        if (active && result.data) {
          setForm({
            defaultTitle:
              result.data.defaultTitle ?? initialSettings.defaultTitle,
            metaDescription:
              result.data.metaDescription ?? initialSettings.metaDescription,
            keywords: result.data.keywords ?? initialSettings.keywords,
            siteUrl: result.data.siteUrl ?? initialSettings.siteUrl,
            allowIndexing: result.data.allowIndexing ?? true,
            maintenanceMode: result.data.maintenanceMode ?? false,
          });
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "Unable to load settings.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSettings();

    return () => {
      active = false;
    };
  }, []);

  function updateField<K extends keyof SiteSettings>(
    key: K,
    value: SiteSettings[K],
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));

    setMessage("");
    setError("");
  }

  async function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save settings.");
      }

      setMessage("Website settings saved successfully.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="space-y-5">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="h-52 animate-pulse rounded-2xl border border-white/10 bg-brand-surface"
          />
        ))}
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-7">
      <SettingsCard
        number="01"
        eyebrow="Search Engine Optimization"
        title="Search appearance"
        description="Control the default information search engines can use to understand your website."
      >
        <Field
          label="Default Meta Title"
          value={form.defaultTitle}
          onChange={(value) => updateField("defaultTitle", value)}
          placeholder="MUSA Cafe & Restaurant | Layyah"
          hint="Keep your title descriptive and ideally around 50–60 characters."
        />

        <Field
          label="Meta Description"
          value={form.metaDescription}
          onChange={(value) => updateField("metaDescription", value)}
          textarea
          hint={`${form.metaDescription.length} characters. Aim for approximately 150–160 characters.`}
        />

        <Field
          label="SEO Keywords"
          value={form.keywords}
          onChange={(value) => updateField("keywords", value)}
          placeholder="Restaurant in Layyah, BBQ, Pakistani food"
          hint="Comma-separated keywords for your internal SEO configuration."
        />

        <Field
          label="Website URL"
          value={form.siteUrl}
          onChange={(value) => updateField("siteUrl", value)}
          placeholder="https://example.com"
        />
      </SettingsCard>

      <SettingsCard
        number="02"
        eyebrow="Search Visibility"
        title="Website visibility"
        description="Configure whether search engines should be allowed to index your website."
      >
        <Toggle
          title="Allow Search Engine Indexing"
          description="Allow search engines to index your website pages."
          checked={form.allowIndexing}
          onChange={(value) => updateField("allowIndexing", value)}
        />

        <p className="rounded-xl border border-brand-gold/20 bg-brand-gold/5 p-4 text-xs leading-6 text-brand-muted">
          Disabling indexing will need to be connected to your Next.js metadata
          and robots configuration before it takes effect.
        </p>
      </SettingsCard>

      <SettingsCard
        number="03"
        eyebrow="Website Availability"
        title="Maintenance mode"
        description="Control the maintenance status of your restaurant website."
      >
        <Toggle
          title="Enable Maintenance Mode"
          description="Mark the website as under maintenance."
          checked={form.maintenanceMode}
          onChange={(value) => updateField("maintenanceMode", value)}
        />

        <p className="rounded-xl border border-brand-gold/20 bg-brand-gold/5 p-4 text-xs leading-6 text-brand-muted">
          When enabled and saved, public visitors will be redirected to the MUSA
          maintenance page. Admin access will remain available through your
          protected dashboard.
        </p>
      </SettingsCard>

      {error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {message && (
        <div className="rounded-xl border border-green-500/30 bg-green-500/10 p-4 text-sm text-green-400">
          {message}
        </div>
      )}

      <div className="sticky bottom-4 z-20 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-brand-bg/95 p-5 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:px-7">
        <div>
          <p className="text-sm font-semibold text-brand-ivory">
            Save website settings
          </p>

          <p className="mt-1 text-xs text-brand-muted">
            Your configuration will be stored in MongoDB.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-brand-gold px-8 py-4 text-xs font-bold uppercase tracking-[0.15em] text-brand-bg transition duration-300 hover:-translate-y-0.5 hover:bg-brand-gold-light disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Settings →"}
        </button>
      </div>
    </form>
  );
}
