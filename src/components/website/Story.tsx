import Image from "next/image";

import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";

import type { Restaurant } from "@/types/restaurant";

type StoryProps = {
  restaurant: Restaurant;
};

export default function Story({ restaurant }: StoryProps) {
  return (
    <section className="overflow-hidden bg-brand-bg py-24 sm:py-32">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* IMAGE */}

          <div className="relative mx-auto w-full max-w-xl lg:mx-0">
            <div className="absolute -left-4 -top-4 size-28 rounded-tl-3xl border-l border-t border-brand-gold/40" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-brand-surface">
              {restaurant.coverImage ? (
                <Image
                  src={restaurant.coverImage}
                  alt={`${restaurant.name} restaurant atmosphere`}
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-1000 hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.13),transparent_65%)]">
                  {restaurant.logo ? (
                    <Image
                      src={restaurant.logo}
                      alt={`${restaurant.name} logo`}
                      width={150}
                      height={150}
                      unoptimized
                      className="size-28 rounded-full object-contain"
                    />
                  ) : (
                    <span className="font-display text-8xl text-brand-gold/30">
                      {restaurant.name.charAt(0)}
                    </span>
                  )}
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

              <div className="absolute bottom-7 left-7">
                <p className="text-[9px] font-semibold uppercase tracking-[0.3em] text-brand-gold">
                  Discover MUSA
                </p>

                <p className="mt-2 font-display text-2xl text-white sm:text-3xl">
                  {restaurant.city || "Layyah"}
                </p>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 size-24 rounded-br-3xl border-b border-r border-brand-gold/40" />
          </div>

          {/* CONTENT */}

          <div className="lg:pl-4">
            <SectionHeading
              eyebrow="Our Story"
              title="Good food. Beautiful moments. Lasting memories."
              description={
                restaurant.description ||
                "A place where food, atmosphere and people come together."
              }
            />

            <div className="mt-7 h-px w-16 bg-brand-gold/60" />

            <p className="mt-7 max-w-xl text-sm leading-8 text-brand-muted">
              At {restaurant.name}, we believe that every meal is an opportunity
              to bring people together. From flavorful Pakistani favorites and
              BBQ to cafe and continental selections, our aim is to make every
              visit memorable.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Button href="/about" variant="secondary">
                Discover Our Story
                <span className="ml-3">→</span>
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-2 gap-6 border-t border-white/10 pt-7">
              <div>
                <p className="font-display text-2xl text-brand-gold">Quality</p>

                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                  Food & Ingredients
                </p>
              </div>

              <div>
                <p className="font-display text-2xl text-brand-gold">
                  Hospitality
                </p>

                <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-brand-muted">
                  Every Guest Matters
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
