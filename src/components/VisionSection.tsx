import AnimatedSection from "./AnimatedSection";

const VisionSection = () => (
  <section id="vision" className="section-padding scroll-mt-16" style={{ background: "#2B4D3F" }}>
    <div className="content-max flex flex-col items-center">
      <AnimatedSection>
        <div className="section-divider">
          <div className="section-label justify-center" style={{ color: "rgba(249, 247, 242, 0.5)" }}>
            <span style={{ color: "rgba(249, 247, 242, 0.35)" }}>07</span> Vision
          </div>
        </div>
        <h2 className="heading-section mb-4 text-center" style={{ color: "#F9F7F2" }}>
          What I'm Building Toward
        </h2>
      </AnimatedSection>

      <AnimatedSection delay={0.15}>
        <div className="max-w-[680px] space-y-6 text-base md:text-lg leading-[1.9] font-normal text-center font-serif" style={{ color: "rgba(249, 247, 242, 0.85)" }}>
          <p>
            I started in science, drawn to its discipline, its patience, its insistence on asking why before assuming anything. But the questions that captivated me eventually outgrew the lab.
          </p>
          <p>
            I wanted to understand how breakthroughs actually reach people. How a discovery becomes a company. How a strategy either holds or falls apart under pressure. So I stepped into business, not to leave science behind, but to give it more reach.
          </p>
          <p>
            Now I operate at the intersection of both. I believe the most consequential work in health and innovation happens when analytical depth meets conviction, when someone can read the data and the room, understand the pipeline and the market, and move with both precision and purpose.
          </p>
          <p className="italic" style={{ color: "rgba(249, 247, 242, 0.95)" }}>
            That's what I'm building toward. Not a title. A way of working. And I'm nowhere near done learning.
          </p>
        </div>
      </AnimatedSection>
    </div>
  </section>
);

export default VisionSection;
