import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import type { Restaurant } from "@/types/restaurant";

type HeroProps = {
  restaurant: Restaurant;
};

export default function Hero({ restaurant }: HeroProps) {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-brand-bg lg:min-h-screen">
      {/* BACKGROUND IMAGE */}
      {restaurant.coverImage && (
        <div
          className="absolute inset-0 -z-30 scale-[1.02] bg-cover bg-center transition-transform duration-[12000ms] ease-out hover:scale-105"
          style={{
            backgroundImage: `url("${restaurant.coverImage}")`,
          }}
        />
      )}

      {/* DARK OVERLAYS */}
      <div className="absolute inset-0 -z-20 bg-gradient-to-b from-black/65 via-black/55 to-brand-bg" />

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-black/50 via-transparent to-black/20" />

      {/* GOLD AMBIENT LIGHT */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-gold/[0.07] blur-[130px]" />

      {/* FRAME */}
      <div className="pointer-events-none absolute inset-4 rounded-2xl border border-white/10 sm:inset-6 lg:inset-8" />

      {/* CONTENT */}
      <Container className="relative py-32 sm:py-36 lg:py-40">
        <div className="mx-auto max-w-5xl text-center">
          {/* EYEBROW */}
          <div className="mb-8 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-brand-gold/70 sm:w-14" />

            <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-brand-gold sm:text-[11px]">
              {restaurant.tagline || "A Taste Worth Gathering For"}
            </span>

            <span className="h-px w-8 bg-brand-gold/70 sm:w-14" />
          </div>

          {/* WELCOME */}
          <p className="mb-5 font-display text-lg text-brand-ivory/80 sm:text-xl">
            Welcome to
          </p>

          {/* RESTAURANT NAME */}
          <h1 className="mx-auto max-w-5xl text-balance font-display text-5xl font-medium leading-[1.05] tracking-[-0.035em] text-brand-ivory sm:text-7xl lg:text-[6.5rem]">
            {restaurant.name}
          </h1>

          {/* DESCRIPTION */}
          <p className="mx-auto mt-8 max-w-2xl text-sm leading-8 text-white/65 sm:text-base sm:leading-9">
            {restaurant.description}
          </p>

          {/* CTA BUTTONS */}
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
            {/* PRIMARY ORDER BUTTON */}
            <Button
              href="/menu"
              className="min-h-14 min-w-48 justify-center px-9 py-4 shadow-xl shadow-brand-gold/20 transition duration-300 hover:-translate-y-1"
            >
              Order Now
              <span className="ml-3">→</span>
            </Button>

            {/* SECONDARY MENU BUTTON */}
            <Button
              href="/menu"
              variant="secondary"
              className="min-h-14 min-w-48 justify-center px-9 py-4 transition duration-300 hover:-translate-y-1"
            >
              Explore Our Menu
            </Button>
          </div>

          {/* LOCATION */}
          <div className="mt-12 flex items-center justify-center gap-3 text-[9px] font-medium uppercase tracking-[0.25em] text-white/50 sm:text-[10px]">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>

            <span>
              {[restaurant.city, restaurant.country]
                .filter(Boolean)
                .join(", ") || "Layyah, Pakistan"}
            </span>
          </div>
        </div>
      </Container>

      {/* BOTTOM DECORATIVE LINE */}
      <div className="absolute bottom-0 left-1/2 h-16 w-px -translate-x-1/2 bg-gradient-to-b from-brand-gold/50 to-transparent" />
    </section>
  );
}
