import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ChevronDown, TrendingUp } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useGetCaseStudies } from "../hooks/useQueries";
import type { CaseStudy } from "../backend.d";

// Fallback case studies shown when backend has no data
const fallbackCaseStudies: CaseStudy[] = [
  {
    id: BigInt(1),
    clientName: "ZestKitchen",
    industry: "Food & Beverage",
    problem:
      "High CPM costs with inconsistent delivery and low conversion rates on Facebook Ads.",
    strategy:
      "Restructured campaigns using broad audience stacking with dynamic creative testing, reducing wasted spend by 60%.",
    result:
      "Scaled from 30K to 200K monthly ad spend in 90 days with consistent 4.2x ROAS.",
    roasMultiplier: "4.2x",
    revenueIncrease: "+340%",
  },
  {
    id: BigInt(2),
    clientName: "UrbanThreads PK",
    industry: "Fashion eCommerce",
    problem:
      "Low-quality traffic and high cart abandonment rates. CAC was 3x the acceptable threshold.",
    strategy:
      "Rebuilt the entire funnel — new creative angles targeting emotional pain points, retargeting sequences, and landing page optimization.",
    result:
      "Reduced CAC by 65% and achieved 5.1x ROAS within 6 weeks of campaign relaunch.",
    roasMultiplier: "5.1x",
    revenueIncrease: "+210%",
  },
  {
    id: BigInt(3),
    clientName: "PeakFit Studio",
    industry: "Health & Fitness",
    problem:
      "Struggling to convert cold traffic into gym memberships. Generic ads with no compelling hook.",
    strategy:
      "Created transformation-focused video creatives with strong social proof. Built a 3-step retargeting ladder.",
    result:
      "200 new memberships in 60 days. ROAS of 3.8x on a previously unprofitable account.",
    roasMultiplier: "3.8x",
    revenueIncrease: "+180%",
  },
];

function CaseStudyCard({ study, index, isInView }: { study: CaseStudy; index: number; isInView: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12 }}
      className="rounded-2xl overflow-hidden"
      style={{
        background: "oklch(0.14 0.03 285)",
        border: "1px solid oklch(0.28 0.04 280 / 0.6)",
      }}
    >
      {/* Card header — always visible */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="w-full text-left px-5 py-5 flex items-center justify-between gap-3 transition-colors duration-200"
        style={{ minHeight: "72px" }}
        aria-expanded={expanded}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="font-display font-bold text-base leading-snug"
              style={{ color: "oklch(0.97 0.005 260)" }}
            >
              {study.clientName}
            </span>
            {/* ROAS badge */}
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full shrink-0"
              style={{
                background: "oklch(0.65 0.19 230 / 0.15)",
                color: "oklch(0.75 0.14 230)",
                border: "1px solid oklch(0.65 0.19 230 / 0.3)",
              }}
            >
              {study.roasMultiplier} ROAS
            </span>
          </div>
          <p
            className="text-xs mt-0.5"
            style={{ color: "oklch(0.55 0.03 260)" }}
          >
            {study.industry}
          </p>
        </div>

        <motion.div
          animate={{ rotate: expanded ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0"
          style={{ color: "oklch(0.55 0.03 260)" }}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      {/* Expandable content */}
      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div
              className="px-5 pb-5 space-y-4"
              style={{ borderTop: "1px solid oklch(0.28 0.04 280 / 0.4)" }}
            >
              <div className="pt-4">
                {/* Problem */}
                <div className="mb-3">
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                    style={{
                      background: "oklch(0.577 0.245 27.325 / 0.12)",
                      color: "oklch(0.75 0.18 27)",
                    }}
                  >
                    Problem
                  </span>
                  <p
                    className="text-sm mt-2 leading-relaxed"
                    style={{ color: "oklch(0.70 0.03 260)" }}
                  >
                    {study.problem}
                  </p>
                </div>

                {/* Strategy */}
                <div className="mb-3">
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                    style={{
                      background: "oklch(0.65 0.19 230 / 0.12)",
                      color: "oklch(0.70 0.14 230)",
                    }}
                  >
                    Strategy
                  </span>
                  <p
                    className="text-sm mt-2 leading-relaxed"
                    style={{ color: "oklch(0.70 0.03 260)" }}
                  >
                    {study.strategy}
                  </p>
                </div>

                {/* Result */}
                <div>
                  <span
                    className="text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded"
                    style={{
                      background: "oklch(0.75 0.14 150 / 0.12)",
                      color: "oklch(0.70 0.14 155)",
                    }}
                  >
                    Result
                  </span>
                  <p
                    className="text-sm mt-2 leading-relaxed"
                    style={{ color: "oklch(0.70 0.03 260)" }}
                  >
                    {study.result}
                  </p>
                </div>
              </div>

              {/* Metrics banner */}
              <div
                className="flex gap-3 rounded-xl p-4"
                style={{
                  background: "oklch(0.12 0.025 285)",
                  border: "1px solid oklch(0.28 0.04 280 / 0.4)",
                }}
              >
                <div className="flex-1 text-center">
                  <div
                    className="font-display font-bold text-xl"
                    style={{ color: "oklch(0.65 0.19 230)" }}
                  >
                    {study.roasMultiplier}
                  </div>
                  <div
                    className="text-[11px]"
                    style={{ color: "oklch(0.50 0.02 260)" }}
                  >
                    ROAS
                  </div>
                </div>
                <div
                  className="w-px"
                  style={{ background: "oklch(0.28 0.04 280 / 0.6)" }}
                />
                <div className="flex-1 text-center">
                  <div
                    className="font-display font-bold text-xl flex items-center justify-center gap-1"
                    style={{ color: "oklch(0.70 0.14 155)" }}
                  >
                    <TrendingUp className="w-4 h-4" />
                    {study.revenueIncrease}
                  </div>
                  <div
                    className="text-[11px]"
                    style={{ color: "oklch(0.50 0.02 260)" }}
                  >
                    Revenue Growth
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function CaseStudiesSection() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const { data: caseStudies, isLoading } = useGetCaseStudies();

  const displayData = (caseStudies && caseStudies.length > 0) ? caseStudies : fallbackCaseStudies;

  return (
    <section
      id="case-studies"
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
            Portfolio
          </p>
          <h2
            className="font-display font-bold text-3xl leading-tight"
            style={{ color: "oklch(0.97 0.005 260)" }}
          >
            Case Studies
          </h2>
          <p
            className="text-sm mt-2"
            style={{ color: "oklch(0.55 0.03 260)" }}
          >
            Tap a card to see the full breakdown.
          </p>
        </motion.div>

        {/* Cards */}
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Skeleton
                key={i}
                className="h-20 w-full rounded-2xl"
                style={{ background: "oklch(0.16 0.03 285)" }}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {displayData.map((study, i) => (
              <CaseStudyCard
                key={study.id.toString()}
                study={study}
                index={i}
                isInView={isInView}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
