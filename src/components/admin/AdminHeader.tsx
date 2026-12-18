"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminHeader() {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    if (loggingOut) return;

    setLoggingOut(true);
    setError("");

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Logout failed.");
      }

      router.replace("/admin/login");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to logout.");
      setLoggingOut(false);
    }
  }

  return (
    <header className="sticky top-0 z-40 flex min-h-20 items-center justify-between gap-4 border-b border-white/10 bg-brand-bg/95 px-5 backdrop-blur-xl sm:px-8">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-brand-gold">
          RestaurantOS
        </p>

        <h1 className="mt-1 font-display text-xl text-brand-ivory sm:text-2xl">
          Admin Dashboard
        </h1>

        {error && (
          <p role="alert" className="mt-1 text-xs text-red-400">
            {error}
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden text-right sm:block">
          <p className="text-sm font-medium text-brand-ivory">
            MUSA Cafe & Restaurant
          </p>

          <p className="mt-1 text-xs text-brand-muted">Restaurant Management</p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          disabled={loggingOut}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-red-500/20 px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-red-400 transition hover:border-red-500/50 hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>↗</span>
          {loggingOut ? "Signing Out..." : "Logout"}
        </button>
      </div>
    </header>
  );
}
