import AnimatedSection from "./AnimatedSection";
import { BookOpen, Lightbulb, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ChilliIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4C12 3 13 2 15 2C15 4 13 4 12 5" />
    <path d="M12 5C9 5 7 8 7 12C7 16 9 20 11 21.5C11.5 22 12.5 22 13 21.5C15 20 17 16 17 12C17 8 15 5 12 5Z" />
  </svg>
);

type IconComponent = LucideIcon | (() => JSX.Element);

const items: {
  icon: IconComponent;
  label: string;
  content: string;
  aside: string;
}[] = [
  {
    icon: BookOpen,
    label: "Reading",
    content: "Never Split the Difference",
    aside: "negotiation skills that didn't fail me when shopping ;)",
  },
  {
    icon: Lightbulb,
    label: "Learning",
    content: "Financial modeling + case frameworks",
    aside: "and when to stop over-analyzing (still figuring that part out)",
  },
  {
    icon: ChilliIcon,
    label: "Eating",
    content: "Every spicy food spot in San Jose",
    aside: "my side hustle is food recommending",
  },
  {
    icon: Wrench,
    label: "Building",
    content: "This portfolio — finally",
    aside: "ask me how many times I've rewritten the headline",
  },
];

const CurrentlySection = () => {
  return (
    <section id="currently" className="section-padding scroll-mt-16 relative z-[1]">
      <div className="content-max">
        <AnimatedSection>
          <div className="section-divider">
            <div className="section-label">
              <span>06</span> Currently
            </div>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <AnimatedSection key={item.label} delay={i * 0.1} className="h-full">
              <div className="bg-background border border-border shadow-md hover:shadow-lg transition-shadow duration-300 p-7 h-full">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 shrink-0">
                    <item.icon className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="font-mono text-[0.62rem] font-light uppercase tracking-[0.12em] text-ink-faint mb-1">
                      {item.label}
                    </p>
                    <p className="font-serif text-xl font-normal text-foreground leading-snug mb-2">
                      {item.content}
                    </p>
                    <p className="font-sans text-sm text-muted-foreground italic leading-relaxed">
                      {item.aside}
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CurrentlySection;
