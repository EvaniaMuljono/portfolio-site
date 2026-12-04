import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const workItems = [
  {
    company: "Santa Clara University",
    period: "2025 – Present",
    title: "MBA Candidate & Research Assistant",
    description:
      "Research Assistant to Professor Santoro, supporting academic research and case development.",
    tags: ["Research", "AI Ethics", "Case Development"],
  },
  {
    company: "Lin-Zhi International",
    period: "2022 – 2025",
    title: "Development Associate, R&D (promoted from Production)",
    description:
      "Led regulated programs from start to finish, including an FDA 510(k) submission across multiple departments and a CLIA validation that secured first-pass clearance on schedule. I'm the person who keeps complex, cross-functional work moving without letting compliance or details slip.",
    tags: ["FDA 510(k)", "CLIA Validation", "Regulatory", "R&D", "Cross-Functional"],
  },
];

type WorkItem = (typeof workItems)[number];

const WorkCard = ({ item }: { item: WorkItem }) => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className="bg-background border border-border overflow-hidden shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary/40"
    >
      {/* Header */}
      <div className="px-6 md:px-8 pt-6 md:pt-7 pb-5">
        <div className="flex items-start justify-between gap-4 mb-2">
          <p className="font-mono text-[0.7rem] font-normal uppercase tracking-[0.08em] text-primary">
            {item.company}
          </p>
          <p className="font-mono text-[0.62rem] font-light text-ink-faint tracking-[0.05em] shrink-0">
            {item.period}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <h4 className="font-serif text-lg font-normal text-foreground group-hover:text-primary transition-colors">
            {item.title}
          </h4>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="text-primary shrink-0"
            aria-hidden
          >
            <ChevronDown className="w-5 h-5" />
          </motion.span>
        </div>
      </div>

      {/* Collapsible body */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 md:px-8 pb-6 md:pb-7">
              <p className="font-sans text-[0.88rem] leading-[1.7] text-muted-foreground">
                {item.description}
              </p>
              {item.footnote && (
                <span className="font-mono text-[0.6rem] font-light text-ink-faint tracking-[0.05em] mt-3 block">
                  * {item.footnote}
                </span>
              )}
              <div className="flex flex-wrap gap-2 mt-4">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[0.58rem] font-light uppercase tracking-[0.08em] text-primary border border-primary/50 px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const WorkSection = () => (
  <section id="work" className="section-padding scroll-mt-16">
    <div className="content-max">
      <AnimatedSection>
        <div className="section-divider">
          <div className="section-label">
            <span>02</span> Work
          </div>
        </div>
      </AnimatedSection>

      <div className="space-y-4">
        {workItems.map((item, i) => (
          <AnimatedSection key={item.company} delay={i * 0.1}>
            <WorkCard item={item} />
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default WorkSection;
