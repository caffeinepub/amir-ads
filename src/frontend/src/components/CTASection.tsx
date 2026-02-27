import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";

interface CTASectionProps {
  onBookCall: () => void;
}

export function CTASection({ onBookCall }: CTASectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="px-5 py-24 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, oklch(0.09 0.008 275) 0%, oklch(0.11 0.04 285) 50%, oklch(0.09 0.015 280) 100%)",
      }}
    >
      {/* Purple glow background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none" aria-hidden="true">
        <div
          className="w-72 h-72 rounded-full"
          style={{
            background: "radial-gradient(circle, oklch(0.22 0.09 290 / 0.4) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      <div className="max-w-sm mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          {/* Icon accent */}
          <div className="flex justify-center mb-6">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: "oklch(0.65 0.19 230 / 0.12)",
                border: "1px solid oklch(0.65 0.19 230 / 0.25)",
              }}
            >
              <ArrowRight
                className="w-6 h-6"
                style={{ color: "oklch(0.65 0.19 230)" }}
              />
            </div>
          </div>

          <p
            className="text-xs tracking-[0.2em] uppercase font-semibold mb-3"
            style={{ color: "oklch(0.65 0.19 230)" }}
          >
            Let's Work Together
          </p>

          <h2
            className="font-display font-bold text-3xl leading-tight mb-4"
            style={{ color: "oklch(0.97 0.005 260)" }}
          >
            Ready to Scale Your Business?
          </h2>

          <p
            className="text-base leading-relaxed mb-10"
            style={{ color: "oklch(0.60 0.035 260)" }}
          >
            Let's build a predictable revenue system for your brand.
          </p>

          {/* CTA button with pulse */}
          <button
            type="button"
            onClick={onBookCall}
            className="btn-pulse w-full py-5 px-8 rounded-2xl font-display font-bold text-lg transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 min-h-[60px]"
            style={{
              background: "oklch(0.65 0.19 230)",
              color: "oklch(0.98 0 0)",
            }}
          >
            Schedule Strategy Call
            <ArrowRight className="w-5 h-5" />
          </button>

          <p
            className="text-xs mt-4"
            style={{ color: "oklch(0.45 0.02 260)" }}
          >
            Free consultation · No commitment
          </p>
        </motion.div>
      </div>
    </section>
  );
}
