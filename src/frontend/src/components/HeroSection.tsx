import { motion } from "motion/react";

interface HeroSectionProps {
  onBookCall: () => void;
}

export function HeroSection({ onBookCall }: HeroSectionProps) {
  const scrollToCaseStudies = () => {
    document.getElementById("case-studies")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, oklch(0.13 0.05 290) 0%, oklch(0.09 0.008 275) 55%, oklch(0.10 0.02 280) 100%)",
        backgroundSize: "200% 200%",
        animation: "gradient-flow 8s ease infinite",
      }}
    >
      {/* Background mesh orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, oklch(0.22 0.09 290) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="absolute top-1/2 -right-32 w-80 h-80 rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, oklch(0.65 0.19 230) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute -bottom-20 left-1/4 w-72 h-72 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, oklch(0.20 0.07 290) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(0.92 0.01 260) 1px, transparent 1px), linear-gradient(90deg, oklch(0.92 0.01 260) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-sm w-full mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium mb-8 border"
          style={{
            background: "oklch(0.65 0.19 230 / 0.1)",
            borderColor: "oklch(0.65 0.19 230 / 0.3)",
            color: "oklch(0.75 0.14 230)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: "oklch(0.65 0.19 230)" }}
          />
          Pakistan's Performance Ad Agency
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-display font-bold text-4xl leading-[1.1] tracking-tight mb-5"
          style={{ color: "oklch(0.97 0.005 260)" }}
        >
          We Scale Businesses with{" "}
          <span className="text-gradient-blue">High-Performing</span> Paid Ads.
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-base leading-relaxed mb-10"
          style={{ color: "oklch(0.65 0.04 250)" }}
        >
          Data-driven strategies. Predictable growth. Real ROI.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col gap-3 w-full"
        >
          <button
            type="button"
            onClick={onBookCall}
            className="w-full py-4 px-6 rounded-xl font-semibold text-base transition-all duration-200 active:scale-95 min-h-[52px]"
            style={{
              background: "oklch(0.65 0.19 230)",
              color: "oklch(0.98 0 0)",
              boxShadow: "0 4px 20px oklch(0.65 0.19 230 / 0.35)",
            }}
          >
            Book Free Strategy Call
          </button>

          <button
            type="button"
            onClick={scrollToCaseStudies}
            className="w-full py-4 px-6 rounded-xl font-semibold text-base transition-all duration-200 active:scale-95 min-h-[52px] border"
            style={{
              background: "transparent",
              borderColor: "oklch(0.65 0.06 260 / 0.5)",
              color: "oklch(0.85 0.03 260)",
            }}
          >
            View Case Studies
          </button>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex items-center justify-center gap-4 mt-10"
        >
          {["100+ Clients", "500K+ PKR Spend", "3.8x ROAS"].map((stat) => (
            <div key={stat} className="flex items-center gap-1.5">
              <span
                className="w-1 h-1 rounded-full"
                style={{ background: "oklch(0.65 0.19 230)" }}
              />
              <span className="text-xs" style={{ color: "oklch(0.55 0.03 260)" }}>
                {stat}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ color: "oklch(0.45 0.02 260)" }}
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-5 h-8 rounded-full border flex items-start justify-center pt-1.5"
          style={{ borderColor: "oklch(0.35 0.02 260)" }}
        >
          <div
            className="w-1 h-2 rounded-full"
            style={{ background: "oklch(0.65 0.19 230)" }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
