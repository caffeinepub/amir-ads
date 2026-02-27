import { useRef, useState, useCallback } from "react";
import { motion, useInView } from "motion/react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetTestimonials } from "../hooks/useQueries";
import type { Testimonial } from "../backend.d";

const fallbackTestimonials: Testimonial[] = [
  {
    id: BigInt(1),
    clientName: "Haris Iqbal",
    clientTitle: "Founder, ZestKitchen",
    quote:
      "Amir Ads completely transformed our Facebook presence. We went from burning money on ads to a consistent 4x ROAS. These guys know their craft.",
    imageUrl: "",
  },
  {
    id: BigInt(2),
    clientName: "Sara Malik",
    clientTitle: "CEO, UrbanThreads PK",
    quote:
      "Within 6 weeks, our cost per acquisition dropped by 65%. The team's strategic approach to creatives made all the difference.",
    imageUrl: "",
  },
  {
    id: BigInt(3),
    clientName: "Bilal Raza",
    clientTitle: "Owner, PeakFit Studio",
    quote:
      "200 new gym memberships in 60 days. I couldn't have imagined this result before working with Amir Ads.",
    imageUrl: "",
  },
  {
    id: BigInt(4),
    clientName: "Nadia Farooq",
    clientTitle: "Marketing Head, GlowSkin",
    quote:
      "The conversion funnel they built for us is a masterclass in digital marketing. Revenue is up 3x since we started.",
    imageUrl: "",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const avatarColors = [
  "oklch(0.40 0.12 250)",
  "oklch(0.35 0.10 290)",
  "oklch(0.38 0.08 220)",
  "oklch(0.42 0.09 260)",
];

function TestimonialSlide({
  testimonial,
  colorIndex,
}: {
  testimonial: Testimonial;
  colorIndex: number;
}) {
  return (
    <div
      className="rounded-2xl px-6 py-7 h-full flex flex-col"
      style={{
        background: "oklch(0.14 0.03 285)",
        border: "1px solid oklch(0.28 0.04 280 / 0.6)",
      }}
    >
      {/* Quote mark */}
      <div
        className="font-display font-bold text-5xl leading-none mb-3 -mt-1"
        style={{ color: "oklch(0.65 0.19 230 / 0.4)" }}
        aria-hidden="true"
      >
        "
      </div>

      {/* Quote */}
      <p
        className="text-sm leading-relaxed flex-1 italic"
        style={{ color: "oklch(0.72 0.03 260)" }}
      >
        {testimonial.quote}
      </p>

      {/* Author */}
      <div className="flex items-center gap-3 mt-6 pt-5" style={{ borderTop: "1px solid oklch(0.28 0.04 280 / 0.4)" }}>
        {testimonial.imageUrl ? (
          <img
            src={testimonial.imageUrl}
            alt={testimonial.clientName}
            className="w-10 h-10 rounded-full object-cover shrink-0"
          />
        ) : (
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 text-sm font-bold"
            style={{
              background: avatarColors[colorIndex % avatarColors.length],
              color: "oklch(0.95 0.01 260)",
            }}
          >
            {getInitials(testimonial.clientName)}
          </div>
        )}
        <div className="min-w-0">
          <div
            className="font-semibold text-sm leading-snug truncate"
            style={{ color: "oklch(0.92 0.01 260)" }}
          >
            {testimonial.clientName}
          </div>
          <div
            className="text-xs truncate"
            style={{ color: "oklch(0.55 0.03 260)" }}
          >
            {testimonial.clientTitle}
          </div>
        </div>
      </div>
    </div>
  );
}

export function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { data: testimonials, isLoading } = useGetTestimonials();
  const [activeIndex, setActiveIndex] = useState(0);

  const displayData =
    testimonials && testimonials.length > 0 ? testimonials : fallbackTestimonials;

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    const index = Math.round(scrollLeft / clientWidth);
    setActiveIndex(index);
  }, []);

  const scrollTo = (index: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollTo({
      left: index * scrollRef.current.clientWidth,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  return (
    <section
      ref={ref}
      className="py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.11 0.025 285) 0%, oklch(0.09 0.008 275) 100%)",
      }}
    >
      <div className="max-w-sm mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-8 px-5"
        >
          <p
            className="text-xs tracking-[0.2em] uppercase font-semibold mb-2"
            style={{ color: "oklch(0.65 0.19 230)" }}
          >
            Testimonials
          </p>
          <h2
            className="font-display font-bold text-3xl leading-tight"
            style={{ color: "oklch(0.97 0.005 260)" }}
          >
            Client Results
          </h2>
        </motion.div>

        {/* Slider */}
        {isLoading ? (
          <div className="px-5">
            <Skeleton
              className="h-52 w-full rounded-2xl"
              style={{ background: "oklch(0.16 0.03 285)" }}
            />
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory gap-4 px-5 pb-2"
                style={{
                  scrollbarWidth: "none",
                  msOverflowStyle: "none",
                }}
              >
                {displayData.map((t, i) => (
                  <div
                    key={t.id.toString()}
                    className="shrink-0 w-full snap-center"
                  >
                    <TestimonialSlide testimonial={t} colorIndex={i} />
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-5">
              {displayData.map((t, i) => (
                <button
                  key={t.id.toString()}
                  type="button"
                  onClick={() => scrollTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="transition-all duration-200"
                  style={{
                    width: activeIndex === i ? "24px" : "8px",
                    height: "8px",
                    borderRadius: "4px",
                    background:
                      activeIndex === i
                        ? "oklch(0.65 0.19 230)"
                        : "oklch(0.30 0.03 280)",
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
