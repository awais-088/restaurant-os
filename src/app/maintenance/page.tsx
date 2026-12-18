import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Temporarily Unavailable",
  description: "MUSA Cafe & Restaurant is undergoing scheduled maintenance.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#090909] px-5 py-16 text-[#F5F0E6]">
      <div className="w-full max-w-2xl text-center">
        <div className="mx-auto mb-8 flex size-20 items-center justify-center rounded-full border border-[#CBA65B]/30 bg-[#CBA65B]/10">
          <span className="font-display text-4xl text-[#CBA65B]">M</span>
        </div>

        <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#CBA65B]">
          MUSA Cafe & Restaurant
        </p>

        <h1 className="mt-7 font-display text-4xl leading-tight sm:text-6xl">
          Something beautiful
          <br />
          is being prepared.
        </h1>

        <p className="mx-auto mt-7 max-w-lg text-sm leading-8 text-white/50">
          We are currently improving your dining experience. Our website will be
          back shortly. Thank you for your patience.
        </p>

        <div className="mx-auto mt-10 h-px w-24 bg-[#CBA65B]/50" />

        <p className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/30">
          MUSA Cafe & Restaurant · Layyah, Pakistan
        </p>
      </div>
    </main>
  );
}
