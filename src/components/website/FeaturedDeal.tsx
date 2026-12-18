import Image from "next/image";
import Button from "@/components/ui/Button";
import Container from "@/components/ui/Container";
import type { RestaurantDeal } from "@/types/content";

type FeaturedDealProps = {
  deal: RestaurantDeal;
  whatsapp?: string;
};

export default function FeaturedDeal({ deal }: FeaturedDealProps) {
  return (
    <section className="bg-brand-surface py-24 sm:py-32">
      <Container>
        <div className="grid overflow-hidden rounded-2xl border border-white/10 bg-brand-bg lg:grid-cols-[1fr_1.05fr]">
          {/* DEAL INFORMATION */}

          <div className="flex items-center p-8 sm:p-12 lg:p-16">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-brand-gold">
                <span className="h-px w-8 bg-brand-gold/60" />
                {deal.badge || "Special at MUSA"}
              </span>

              <h2 className="mt-7 font-display text-4xl leading-[1.05] text-brand-ivory sm:text-5xl lg:text-6xl">
                {deal.title}
              </h2>

              <p className="mt-6 max-w-md text-sm leading-8 text-brand-muted">
                {deal.description}
              </p>

              {deal.price !== undefined && (
                <div className="mt-8">
                  <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-brand-muted">
                    Special Price
                  </p>

                  <p className="mt-2 font-display text-3xl text-brand-gold">
                    Rs. {deal.price.toLocaleString("en-PK")}
                  </p>
                </div>
              )}

              <div className="mt-9">
                <Button href="/menu">
                  Explore This Deal
                  <span className="ml-3">→</span>
                </Button>
              </div>
            </div>
          </div>

          {/* DEAL IMAGE */}

          <div className="relative min-h-[320px] overflow-hidden bg-brand-surface sm:min-h-[450px]">
            {deal.image ? (
              <>
                <Image
                  src={deal.image}
                  alt={deal.title}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
              </>
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.15),transparent_65%)]">
                <span className="font-display text-8xl text-brand-gold/25">
                  M
                </span>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
