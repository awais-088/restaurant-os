import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

const experiences = [
  {
    number: "01",
    title: "Pakistani Cuisine",
    description:
      "Discover traditional flavors, rich spices and familiar favorites prepared for memorable meals.",
  },
  {
    number: "02",
    title: "BBQ & Grill",
    description:
      "Enjoy smoky grilled specialties and delicious selections made for sharing.",
  },
  {
    number: "03",
    title: "Cafe & Continental",
    description:
      "Explore cafe favorites and continental selections for every mood and occasion.",
  },
];

export default function Experience() {
  return (
    <section className="bg-brand-surface py-24 sm:py-32">
      <Container>
        {/* SECTION HEADING */}

        <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="The MUSA Experience"
            title="Something for every taste."
            description="From traditional Pakistani cuisine to BBQ and continental favorites, discover a menu made for every occasion."
          />

          <p className="hidden max-w-xs pb-2 text-right text-xs leading-7 text-brand-muted lg:block">
            Great food is best enjoyed with the people who matter.
          </p>
        </div>

        {/* EXPERIENCE CARDS */}

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {experiences.map((experience) => (
            <article
              key={experience.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-brand-bg p-7 transition-all duration-500 hover:-translate-y-1 hover:border-brand-gold/30 hover:shadow-xl hover:shadow-black/20 sm:p-9"
            >
              {/* NUMBER */}

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.3em] text-brand-gold">
                  {experience.number}
                </span>

                <span className="text-lg text-brand-gold/50 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-brand-gold">
                  ↗
                </span>
              </div>

              {/* CONTENT */}

              <div className="mt-12">
                <h3 className="font-display text-2xl leading-tight text-brand-ivory transition-colors duration-300 group-hover:text-brand-gold sm:text-3xl">
                  {experience.title}
                </h3>

                <p className="mt-5 text-sm leading-7 text-brand-muted">
                  {experience.description}
                </p>
              </div>

              {/* BOTTOM ACCENT */}

              <div className="mt-9 h-px w-10 bg-brand-gold/50 transition-all duration-500 group-hover:w-full" />
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
