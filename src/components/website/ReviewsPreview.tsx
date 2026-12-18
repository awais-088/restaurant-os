import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import type { Review } from "@/types/content";

type ReviewsPreviewProps = {
  reviews: Review[];
};

export default function ReviewsPreview({ reviews }: ReviewsPreviewProps) {
  return (
    <section className="bg-brand-bg py-24 sm:py-32">
      <Container>
        {/* HEADER */}

        <SectionHeading
          eyebrow="Guest Experiences"
          title="Kind words from our guests."
          description="Every visit matters. Discover what guests have shared about their experience at MUSA."
          align="center"
        />

        {/* REVIEWS */}

        {reviews.length > 0 ? (
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.slice(0, 3).map((review) => (
              <article
                key={review.id}
                className="group flex flex-col rounded-2xl border border-white/10 bg-brand-surface p-7 transition duration-500 hover:-translate-y-1 hover:border-brand-gold/30 sm:p-8"
              >
                {/* RATING */}

                <div
                  className="flex items-center gap-1 text-brand-gold"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, index) => (
                    <span
                      key={index}
                      className={
                        index < review.rating
                          ? "text-sm"
                          : "text-sm text-white/15"
                      }
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* QUOTE */}

                <blockquote className="mt-7 flex-1 font-display text-xl leading-relaxed text-brand-ivory sm:text-2xl">
                  “{review.text}”
                </blockquote>

                {/* CUSTOMER */}

                <div className="mt-8 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-brand-ivory">
                      {review.name}
                    </p>

                    {review.source && (
                      <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.2em] text-brand-muted">
                        {review.source}
                      </p>
                    )}
                  </div>

                  <div className="shrink-0 text-right">
                    <p className="font-display text-xl text-brand-gold">
                      {review.rating.toFixed(1)}
                    </p>

                    <p className="text-[8px] uppercase tracking-wider text-brand-muted">
                      Rating
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 border-y border-white/10 py-16 text-center">
            <p className="font-display text-2xl text-brand-ivory">
              Your experience matters.
            </p>

            <p className="mt-3 text-sm text-brand-muted">
              Customer reviews will be featured here as they become available.
            </p>
          </div>
        )}
      </Container>
    </section>
  );
}
