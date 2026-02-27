import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "motion/react";

const stats = [
  { value: "500K+", suffix: "", label: "PKR Ad Spend Managed", numeric: 500 },
  { value: "100+", suffix: "", label: "Clients Served", numeric: 100 },
  { value: "3.8x", suffix: "", label: "Average ROAS", numeric: 3.8 },
];

function AnimatedCounter({
  target,
  isFloat,
  suffix,
  triggered,
}: {
  target: number;
  isFloat: boolean;
  suffix: string;
  triggered: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!triggered) return;
    const duration = 1800;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      current = Math.min(current + increment, target);
      setCount(current);
      if (step >= steps) clearInterval(interval);
    }, duration / steps);

    return () => clearInterval(interval);
  }, [triggered, target]);

  const display = isFloat
    ? count.toFixed(1)
    : count >= 1000
    ? `${Math.floor(count / 1000)}K`
    : Math.floor(count).toString();

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

function GrowthChart({ triggered }: { triggered: boolean }) {
  // Path for an upward growth curve on 300x120 viewbox
  const path =
    "M 10,100 C 40,95 60,85 80,75 S 120,50 150,40 S 200,20 230,15 S 270,12 290,10";

  return (
    <div className="mt-12 relative">
      <div
        className="rounded-2xl p-5 relative overflow-hidden"
        style={{
          background: "oklch(0.12 0.025 285)",
          border: "1px solid oklch(0.28 0.04 280 / 0.5)",
        }}
      >
        {/* Grid lines */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: "linear-gradient(oklch(0.65 0.19 230) 1px, transparent 1px), linear-gradient(90deg, oklch(0.65 0.19 230) 1px, transparent 1px)",
          backgroundSize: "40px 24px",
        }} />

        <p
          className="text-xs font-semibold tracking-widest uppercase mb-4 relative z-10"
          style={{ color: "oklch(0.50 0.03 260)" }}
        >
          Revenue Growth Trajectory
        </p>

        <svg
          viewBox="0 0 300 120"
          className="w-full h-28 relative z-10"
          aria-hidden="true"
        >
          {/* Glow filter */}
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="3" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.65 0.19 230)" stopOpacity="0.6" />
              <stop offset="100%" stopColor="oklch(0.75 0.14 200)" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="areaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="oklch(0.65 0.19 230)" stopOpacity="0.2" />
              <stop offset="100%" stopColor="oklch(0.65 0.19 230)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Area fill */}
          {triggered && (
            <motion.path
              d="M 10,100 C 40,95 60,85 80,75 S 120,50 150,40 S 200,20 230,15 S 270,12 290,10 L 290,110 L 10,110 Z"
              fill="url(#areaGrad)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          )}

          {/* Main line */}
          {triggered && (
            <motion.path
              d={path}
              fill="none"
              stroke="url(#lineGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#glow)"
              strokeDasharray="1000"
              initial={{ strokeDashoffset: 1000 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          )}

          {/* Endpoint dot */}
          {triggered && (
            <motion.circle
              cx="290"
              cy="10"
              r="4"
              fill="oklch(0.75 0.14 200)"
              filter="url(#glow)"
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.8, duration: 0.4 }}
            />
          )}
        </svg>

        {/* Y-axis labels */}
        <div className="flex justify-between mt-2">
          {["Start", "Month 3", "Month 6", "Today"].map((label) => (
            <span
              key={label}
              className="text-[10px]"
              style={{ color: "oklch(0.40 0.02 260)" }}
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResultsSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="px-5 py-20 relative overflow-hidden"
      style={{
        background: "linear-gradient(180deg, oklch(0.09 0.008 275) 0%, oklch(0.11 0.025 285) 100%)",
      }}
    >
      {/* Purple glow accent */}
      <div
        className="absolute top-0 right-0 w-64 h-64 opacity-20 pointer-events-none"
        style={{
          background: "radial-gradient(circle, oklch(0.22 0.09 290) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      <div className="max-w-sm mx-auto relative z-10">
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
            Proof
          </p>
          <h2
            className="font-display font-bold text-3xl leading-tight"
            style={{ color: "oklch(0.97 0.005 260)" }}
          >
            Our Results
          </h2>
        </motion.div>

        {/* Stat counters */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center rounded-2xl py-5 px-2"
              style={{
                background: "oklch(0.14 0.03 285)",
                border: "1px solid oklch(0.28 0.04 280 / 0.6)",
              }}
            >
              <div
                className="font-display font-bold text-2xl leading-none mb-1.5"
                style={{ color: "oklch(0.65 0.19 230)" }}
              >
                <AnimatedCounter
                  target={stat.numeric}
                  isFloat={stat.numeric < 10}
                  suffix={stat.value.includes("+") ? "+" : "x"}
                  triggered={isInView}
                />
              </div>
              <p
                className="text-[11px] leading-tight"
                style={{ color: "oklch(0.55 0.03 260)" }}
              >
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Growth chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <GrowthChart triggered={isInView} />
        </motion.div>
      </div>
    </section>
  );
}
