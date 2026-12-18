import Image from "next/image";
import Link from "next/link";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { GalleryItem } from "@/types/content";

type GalleryPreviewProps = {
  items: GalleryItem[];
};

export default function GalleryPreview({ items }: GalleryPreviewProps) {
  return (
    <section className="bg-brand-surface py-24 sm:py-32">
      <Container>
        {/* HEADER */}

        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="A Glimpse Inside"
            title="Moments worth sharing."
            description="Take a look at the food, atmosphere and experiences that make MUSA special."
          />

          <Link
            href="/gallery"
            className="group inline-flex w-fit items-center gap-3 border-b border-brand-gold/40 pb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold transition hover:border-brand-gold"
          >
            View All Photos
            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>

        {/* GALLERY */}

        {items.length > 0 ? (
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {items.map((item) => (
              <article key={item.id} className="group min-w-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-brand-bg sm:rounded-2xl">
                  {item.image ? (
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 25vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle_at_center,rgba(201,164,92,0.12),transparent_65%)]">
                      <span className="font-display text-5xl text-brand-gold/25">
                        M
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="absolute inset-x-0 bottom-0 p-3 sm:p-5">
                    {item.category && (
                      <p className="text-[8px] font-semibold uppercase tracking-[0.2em] text-brand-gold sm:text-[9px]">
                        {item.category}
                      </p>
                    )}

                    <h3 className="mt-1 font-display text-base text-white sm:text-xl">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 border-y border-white/10 py-16 text-center">
            <p className="font-display text-2xl text-brand-ivory">
              Our gallery is growing.
            </p>

            <p className="mt-3 text-sm text-brand-muted">
              Restaurant photographs will appear here soon.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
