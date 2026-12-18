import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { FeaturedDish } from "@/types/content";

type FeaturedDishesProps = {
  dishes: FeaturedDish[];
};

export default function FeaturedDishes({ dishes }: FeaturedDishesProps) {
  return (
    <section className="bg-brand-bg py-24 sm:py-32">
      <Container>
        {/* HEADING */}

        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="From Our Kitchen"
            title="Made to be remembered."
            description="Discover a selection of signature favorites, thoughtfully prepared for every occasion."
          />

          <Link
            href="/menu"
            className="group inline-flex w-fit items-center gap-3 border-b border-brand-gold/40 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold transition hover:border-brand-gold"
          >
            Explore Full Menu
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* DISHES */}

        {dishes.length > 0 ? (
          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {dishes.map((dish) => (
              <article key={dish.id} className="group min-w-0">
                {/* IMAGE */}

                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-brand-surface">
                  {dish.image ? (
                    <Image
                      src={dish.image}
                      alt={dish.name}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.12),transparent_65%)]">
                      <span className="font-display text-6xl text-brand-gold/30">
                        M
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70" />

                  {dish.category && (
                    <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/60 px-4 py-2 backdrop-blur-md">
                      <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-brand-ivory">
                        {dish.category}
                      </span>
                    </div>
                  )}
                </div>

                {/* INFORMATION */}

                <div className="pt-6">
                  <h3 className="font-display text-2xl text-brand-ivory transition-colors duration-300 group-hover:text-brand-gold sm:text-3xl">
                    {dish.name}
                  </h3>

                  {dish.description && (
                    <p className="mt-3 line-clamp-2 text-sm leading-7 text-brand-muted">
                      {dish.description}
                    </p>
                  )}

                  <div className="mt-5 h-px w-10 bg-brand-gold/50 transition-all duration-500 group-hover:w-20" />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 border-y border-white/10 py-16 text-center">
            <h3 className="font-display text-3xl text-brand-ivory">
              Something delicious is coming.
            </h3>

            <p className="mt-4 text-sm text-brand-muted">
              Our signature dishes will be featured here soon.
            </p>

            <Link
              href="/menu"
              className="mt-7 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-gold hover:text-brand-gold-light"
            >
              Explore Menu →
            </Link>
          </div>
        )}
      </Container>
    </section>
  );
}
