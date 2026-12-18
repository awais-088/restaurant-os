"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import type { Restaurant, OpeningHour } from "@/types/restaurant";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

const defaultHours: OpeningHour[] = DAYS.map((day) => ({
  day,
  open: "10:30",
  close: "01:00",
  isClosed: false,
}));

const initialRestaurant: Restaurant = {
  id: "musa-layyah",
  name: "MUSA Cafe & Restaurant",
  slug: "musa-cafe-layyah",
  tagline: "A Taste Worth Gathering For",
  description:
    "A premium dining destination in Layyah offering Pakistani, BBQ, cafe and continental favorites.",
  phone: "03013777777",
  whatsapp: "923013777777",
  email: "",
  address: "03, Block A Housing Colony, Layyah, Punjab, Pakistan",
  city: "Layyah",
  country: "Pakistan",
  latitude: undefined,
  longitude: undefined,
  logo: "",
  coverImage: "",
  googleMapsUrl: "",
  openingHours: defaultHours,
  socialLinks: {
    facebook: "",
    instagram: "",
    tiktok: "",
    youtube: "",
  },
  isActive: true,
};

type RestaurantApiData = Partial<Restaurant> & {
  _id?: string;
  openingHours?: Partial<OpeningHour>[];
};

type ApiResponse = {
  success: boolean;
  data?: RestaurantApiData | null;
  message?: string;
};

const inputClass =
  "mt-2 h-12 w-full rounded-xl border border-white/10 bg-brand-bg px-4 text-sm text-brand-ivory outline-none transition duration-300 placeholder:text-brand-muted/40 focus:border-brand-gold/60 focus:ring-2 focus:ring-brand-gold/10 disabled:opacity-40";

const textareaClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-brand-bg p-4 text-sm text-brand-ivory outline-none transition focus:border-brand-gold/60 focus:ring-2 focus:ring-brand-gold/10";

const labelClass =
  "text-[10px] font-bold uppercase tracking-[0.18em] text-brand-muted";

const sectionClass =
  "rounded-2xl border border-white/10 bg-brand-surface p-6 transition duration-300 hover:border-brand-gold/20 sm:p-8";

export default function RestaurantForm() {
  const [form, setForm] = useState<Restaurant>(initialRestaurant);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==========================================
  // NORMALIZE RESTAURANT DATA
  // ==========================================

  function normalizeRestaurant(data: RestaurantApiData): Restaurant {
    const savedHours = Array.isArray(data.openingHours)
      ? data.openingHours
      : [];

    const normalizedHours: OpeningHour[] = DAYS.map((day) => {
      const saved = savedHours.find((hour) => hour.day === day);

      return {
        day,
        open: saved?.open ?? "10:30",
        close: saved?.close ?? "01:00",
        isClosed: saved?.isClosed ?? false,
      };
    });

    return {
      ...initialRestaurant,
      ...data,

      id: data._id || data.id || initialRestaurant.id,

      latitude: data.latitude == null ? undefined : Number(data.latitude),

      longitude: data.longitude == null ? undefined : Number(data.longitude),

      openingHours: normalizedHours,

      socialLinks: {
        ...initialRestaurant.socialLinks,
        ...data.socialLinks,
      },

      logo: data.logo ?? "",
      coverImage: data.coverImage ?? "",

      isActive: data.isActive ?? true,
    };
  }

  // ==========================================
  // LOAD RESTAURANT FROM MONGODB
  // ==========================================

  useEffect(() => {
    let cancelled = false;

    async function loadRestaurant() {
      try {
        setError("");

        const response = await fetch("/api/admin/restaurant", {
          method: "GET",
          cache: "no-store",
        });

        const result: ApiResponse = await response.json();

        if (!response.ok || !result.success) {
          throw new Error(
            result.message || "Unable to load restaurant profile.",
          );
        }

        if (cancelled) return;

        if (result.data) {
          setForm(normalizeRestaurant(result.data));
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load restaurant profile.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadRestaurant();

    return () => {
      cancelled = true;
    };
  }, []);

  // ==========================================
  // UPDATE BASIC FIELDS
  // ==========================================

  function updateField<K extends keyof Restaurant>(
    key: K,
    value: Restaurant[K],
  ) {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));

    setSuccess("");
  }

  // ==========================================
  // UPDATE OPENING HOURS
  // ==========================================

  function updateHour(
    index: number,
    key: keyof OpeningHour,
    value: string | boolean,
  ) {
    setForm((current) => ({
      ...current,

      openingHours: (current.openingHours ?? defaultHours).map((hour, i) =>
        i === index ? { ...hour, [key]: value } : hour,
      ),
    }));

    setSuccess("");
  }

  // ==========================================
  // UPDATE SOCIAL LINKS
  // ==========================================

  function updateSocial(
    key: keyof NonNullable<Restaurant["socialLinks"]>,
    value: string,
  ) {
    setForm((current) => ({
      ...current,

      socialLinks: {
        ...current.socialLinks,
        [key]: value,
      },
    }));

    setSuccess("");
  }

  // ==========================================
  // SAVE RESTAURANT TO MONGODB
  // ==========================================

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch("/api/admin/restaurant", {
        method: "PUT",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          name: form.name.trim(),
          slug: form.slug.trim().toLowerCase(),

          tagline: form.tagline,
          description: form.description,

          phone: form.phone,
          whatsapp: form.whatsapp,
          email: form.email,

          address: form.address,
          city: form.city,
          country: form.country,

          latitude: form.latitude ?? null,
          longitude: form.longitude ?? null,

          logo: form.logo,
          coverImage: form.coverImage,

          googleMapsUrl: form.googleMapsUrl,

          openingHours: form.openingHours,

          socialLinks: form.socialLinks,

          isActive: form.isActive,
        }),
      });

      const result: ApiResponse = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to save restaurant profile.");
      }

      if (result.data) {
        setForm(normalizeRestaurant(result.data));
      }

      setSuccess("Restaurant profile saved successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  // ==========================================
  // LOADING UI
  // ==========================================

  if (loading) {
    return (
      <div className="animate-pulse rounded-2xl border border-white/10 bg-brand-surface p-10">
        <div className="h-5 w-40 rounded bg-white/10" />

        <div className="mt-5 h-8 w-64 rounded bg-white/10" />

        <div className="mt-8 h-12 rounded-xl bg-white/5" />

        <div className="mt-4 h-12 rounded-xl bg-white/5" />

        <p className="mt-8 text-sm text-brand-muted">
          Loading restaurant profile...
        </p>
      </div>
    );
  }

  // ==========================================
  // MAIN FORM
  // ==========================================

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* FEEDBACK */}

      {error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400"
        >
          ✓ {success}
        </div>
      )}

      {/* 01 BASIC INFORMATION */}

      <section className={sectionClass}>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          01 / Basic Information
        </p>

        <h2 className="mt-2 font-display text-3xl text-brand-ivory">
          Restaurant identity
        </h2>

        <p className="mt-2 text-xs text-brand-muted">
          Manage your restaurant name and public identity.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Restaurant Name</label>

            <input
              required
              className={inputClass}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>Website Slug</label>

            <input
              required
              className={inputClass}
              value={form.slug}
              onChange={(e) => updateField("slug", e.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Tagline</label>

            <input
              className={inputClass}
              value={form.tagline || ""}
              onChange={(e) => updateField("tagline", e.target.value)}
            />
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Description</label>

            <textarea
              rows={4}
              className={textareaClass}
              value={form.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
            />
          </div>

          <label className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-brand-bg p-4 sm:col-span-2">
            <span>
              <span className="block text-sm font-semibold text-brand-ivory">
                Restaurant Active
              </span>

              <span className="mt-1 block text-xs text-brand-muted">
                Control whether this restaurant is active.
              </span>
            </span>

            <input
              type="checkbox"
              checked={form.isActive !== false}
              onChange={(e) => updateField("isActive", e.target.checked)}
              className="size-5 accent-brand-gold"
            />
          </label>
        </div>
      </section>

      {/* 02 BRANDING */}

      <section className={sectionClass}>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          02 / Branding
        </p>

        <h2 className="mt-2 font-display text-3xl text-brand-ivory">
          Restaurant imagery
        </h2>

        <p className="mt-2 text-xs text-brand-muted">
          Manage your restaurant logo and homepage cover image.
        </p>

        <div className="mt-8 space-y-8">
          {/* LOGO */}

          <div>
            <label className={labelClass}>Logo Image URL</label>

            <input
              type="url"
              className={inputClass}
              placeholder="https://example.com/logo.png"
              value={form.logo || ""}
              onChange={(e) => updateField("logo", e.target.value)}
            />

            {form.logo && (
              <img
                src={form.logo}
                alt="Restaurant logo preview"
                className="mt-4 size-28 rounded-xl border border-white/10 bg-brand-bg object-contain p-2"
              />
            )}
          </div>

          {/* COVER IMAGE */}

          <div>
            <label className={labelClass}>Cover / Hero Image URL</label>

            <input
              type="url"
              className={inputClass}
              placeholder="https://example.com/restaurant.jpg"
              value={form.coverImage || ""}
              onChange={(e) => updateField("coverImage", e.target.value)}
            />

            {form.coverImage && (
              <img
                src={form.coverImage}
                alt="Restaurant cover preview"
                className="mt-4 aspect-video max-h-64 w-full rounded-xl border border-white/10 object-cover"
              />
            )}
          </div>
        </div>
      </section>

      {/* 03 CONTACT */}

      <section className={sectionClass}>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          03 / Contact Information
        </p>

        <h2 className="mt-2 font-display text-3xl text-brand-ivory">
          Get in touch
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Phone Number</label>

            <input
              type="tel"
              className={inputClass}
              value={form.phone || ""}
              onChange={(e) => updateField("phone", e.target.value)}
            />
          </div>

          <div>
            <label className={labelClass}>WhatsApp Number</label>

            <input
              type="tel"
              className={inputClass}
              placeholder="923013777777"
              value={form.whatsapp || ""}
              onChange={(e) => updateField("whatsapp", e.target.value)}
            />

            <p className="mt-2 text-[10px] text-brand-muted">
              Include country code without + or spaces.
            </p>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>Email Address</label>

            <input
              type="email"
              className={inputClass}
              value={form.email || ""}
              onChange={(e) => updateField("email", e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* 04 LOCATION */}

      <section className={sectionClass}>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          04 / Location
        </p>

        <h2 className="mt-2 font-display text-3xl text-brand-ivory">
          Where to find us
        </h2>

        <div className="mt-8 space-y-6">
          <div>
            <label className={labelClass}>Full Address</label>

            <textarea
              rows={3}
              className={textareaClass}
              value={form.address || ""}
              onChange={(e) => updateField("address", e.target.value)}
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass}>City</label>

              <input
                className={inputClass}
                value={form.city || ""}
                onChange={(e) => updateField("city", e.target.value)}
              />
            </div>

            <div>
              <label className={labelClass}>Country</label>

              <input
                className={inputClass}
                value={form.country || ""}
                onChange={(e) => updateField("country", e.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Latitude</label>

              <input
                type="number"
                step="any"
                min="-90"
                max="90"
                className={inputClass}
                value={form.latitude ?? ""}
                onChange={(e) =>
                  updateField(
                    "latitude",
                    e.target.value === "" ? undefined : Number(e.target.value),
                  )
                }
              />
            </div>

            <div>
              <label className={labelClass}>Longitude</label>

              <input
                type="number"
                step="any"
                min="-180"
                max="180"
                className={inputClass}
                value={form.longitude ?? ""}
                onChange={(e) =>
                  updateField(
                    "longitude",
                    e.target.value === "" ? undefined : Number(e.target.value),
                  )
                }
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Google Maps URL</label>

            <input
              type="url"
              className={inputClass}
              placeholder="https://maps.google.com/..."
              value={form.googleMapsUrl || ""}
              onChange={(e) => updateField("googleMapsUrl", e.target.value)}
            />
          </div>

          {form.googleMapsUrl && (
            <a
              href={form.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex text-xs font-semibold text-brand-gold hover:text-brand-gold-light"
            >
              Preview Google Maps location ↗
            </a>
          )}
        </div>
      </section>

      {/* 05 OPENING HOURS */}

      <section className={sectionClass}>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          05 / Business Hours
        </p>

        <h2 className="mt-2 font-display text-3xl text-brand-ivory">
          Opening schedule
        </h2>

        <p className="mt-2 text-xs text-brand-muted">
          Set different opening and closing times for every day.
        </p>

        <div className="mt-8 space-y-4">
          {(form.openingHours || defaultHours).map((hour, index) => (
            <div
              key={hour.day}
              className="grid gap-4 rounded-xl border border-white/5 bg-brand-bg p-4 sm:grid-cols-[1fr_1fr_1fr_auto] sm:items-center"
            >
              <p className="text-sm font-semibold text-brand-ivory">
                {hour.day}
              </p>

              <div>
                <label className={labelClass}>Opening</label>

                <input
                  type="time"
                  disabled={hour.isClosed}
                  className={inputClass}
                  value={hour.open}
                  onChange={(e) => updateHour(index, "open", e.target.value)}
                />
              </div>

              <div>
                <label className={labelClass}>Closing</label>

                <input
                  type="time"
                  disabled={hour.isClosed}
                  className={inputClass}
                  value={hour.close}
                  onChange={(e) => updateHour(index, "close", e.target.value)}
                />
              </div>

              <label className="flex items-center gap-2 text-xs text-brand-muted">
                <input
                  type="checkbox"
                  checked={hour.isClosed}
                  onChange={(e) =>
                    updateHour(index, "isClosed", e.target.checked)
                  }
                  className="size-4 accent-brand-gold"
                />
                Closed
              </label>
            </div>
          ))}
        </div>
      </section>

      {/* 06 SOCIAL MEDIA */}

      <section className={sectionClass}>
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-gold">
          06 / Social Media
        </p>

        <h2 className="mt-2 font-display text-3xl text-brand-ivory">
          Connect with customers
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          {(["facebook", "instagram", "tiktok", "youtube"] as const).map(
            (platform) => (
              <div key={platform}>
                <label className={labelClass}>{platform}</label>

                <input
                  type="url"
                  className={inputClass}
                  placeholder={`https://${platform}.com/...`}
                  value={form.socialLinks?.[platform] || ""}
                  onChange={(e) => updateSocial(platform, e.target.value)}
                />
              </div>
            ),
          )}
        </div>
      </section>

      {/* SAVE BUTTON */}

      <div className="sticky bottom-3 z-30 flex flex-col justify-between gap-4 rounded-2xl border border-brand-gold/20 bg-brand-bg/95 p-4 shadow-2xl backdrop-blur-xl sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-semibold text-brand-ivory">
            Save restaurant changes
          </p>

          <p className="mt-1 text-xs text-brand-muted">
            Your information will be saved to MongoDB.
          </p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="rounded-full bg-brand-gold px-8 py-4 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-bg transition duration-300 hover:-translate-y-1 hover:bg-brand-gold-light disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving Profile..." : "Save Restaurant Profile →"}
        </button>
      </div>
    </form>
  );
}
