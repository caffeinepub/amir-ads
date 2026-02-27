import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Target, Play, Filter, TrendingUp } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Facebook Ads Management",
    description:
      "Precision-targeted campaigns that reach your ideal customers and drive consistent conversions.",
  },
  {
    icon: Play,
    title: "Video Creative Strategy",
    description:
      "Scroll-stopping video creatives designed to engage, captivate, and convert cold audiences.",
  },
  {
    icon: Filter,
    title: "Conversion Funnel Optimization",
    description:
      "End-to-end funnel design that transforms clicks into paying customers at scale.",
  },
  {
    icon: TrendingUp,
    title: "Performance Scaling Systems",
    description:
      "Systematic scaling frameworks to multiply your ad spend ROI without burning budget.",
  },
];

export function ServicesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="px-5 py-20"
      style={{ background: "oklch(0.09 0.008 275)" }}
    >
      <div className="max-w-sm mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="mb-10"
        >
          <p
            className="text-xs tracking-[0.2em] uppercase font-semibold mb-2"
            style={{ color: "oklch(0.65 0.19 230)" }}
          >
            Services
          </p>
          <h2
            className="font-display font-bold text-3xl leading-tight"
            style={{ color: "oklch(0.97 0.005 260)" }}
          >
            What We Do
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="flex flex-col gap-4">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileTap={{ scale: 0.98 }}
                className="card-service rounded-xl p-5 transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div
                    className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      background: "oklch(0.65 0.19 230 / 0.12)",
                      border: "1px solid oklch(0.65 0.19 230 / 0.2)",
                    }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: "oklch(0.65 0.19 230)" }}
                    />
                  </div>

                  {/* Text */}
                  <div className="flex-1 min-w-0">
                    <h3
                      className="font-display font-semibold text-base mb-1.5 leading-snug"
                      style={{ color: "oklch(0.95 0.005 260)" }}
                    >
                      {service.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "oklch(0.60 0.03 260)" }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
