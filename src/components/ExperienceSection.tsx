import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";
import proSmileCover from "@/assets/ProSmile cover.png";

const projects = [
  {
    title: "The Forge Tool: CrossFit 20th Anniversary Product Proposal",
    date: "Mar 2026",
    tags: ["Product Development", "Customer Validation", "Unit Economics", "Go-to-Market"],
    href: "/MakerChallenge_PhaseA_RGB.pdf",
    coverImage: "/forge-tool-cover.jpg",
    previewLabel: "Product Proposal",
    previewTitle: "The Forge Tool, Phase A Proposal",
    previewMeta: "SCU Makers Challenge \u00B7 19 pages \u00B7 PDF",
    problem:
      "Design and commercialize a commemorative recovery product for the CrossFit Games 20th Anniversary, filling a gap in CrossFit's official product lineup where no branded recovery tools currently exist.",
    approach:
      "Led a 3-person MBA team through customer validation interviews, competitive benchmarking, stakeholder outreach with CrossFit's brand POC, and fabrication feasibility assessment at SCU's Maker Lab.",
    relevance:
      "Recovery tools are standard in CrossFit training, yet CrossFit's official store has no dedicated recovery product. The 20th anniversary creates a limited-window commercial opportunity combining function with commemorative value.",
    impact:
      "Delivered a full Phase A proposal with product spec, validated $28 price point at 2.4x gross margin, bulk cost modeling from 100 to 450 units, and a phased marketing rollout across three sales venues.",
  },
  {
    title: "OmicXHealth: Strategic Business Proposal & Market Analysis",
    date: "Dec 2025",
    tags: ["Oncology Dx", "Competitive Analysis", "M&A Landscape", "Go-to-Market"],
    href: "/Business_Plan_Proposal_OmicXHealth.pdf",
    coverImage: "/omicxhealth-cover.jpg",
    coverPosition: "left center",
    previewLabel: "Presentation Deck",
    previewTitle: "Suggestions for OmicXHealth",
    previewMeta: "BEACH Program \u00B7 24 slides \u00B7 PDF",
    problem:
      "Validate commercial viability and competitive positioning for an early-stage oncology diagnostics pipeline.",
    approach:
      "Competitive landscape analysis benchmarking Guardant Health and GRAIL, with market sizing and segmentation.",
    relevance:
      "High-growth oncology diagnostics market with major strategic players and active M&A activity.",
    impact:
      "Due diligence-style presentation with pipeline positioning, in-licensing, and partnership recommendations.",
  },
  {
    title: "Diskify: Market Strategy & Go-to-Market Roadmap",
    date: "Dec 2025",
    tags: ["SaaS", "Market Strategy", "Go-to-Market", "KPI Framework"],
    href: "/Diskify.pdf",
    coverImage: "/diskify-cover.jpg",
    previewLabel: "Presentation Deck",
    previewTitle: "Market Strategy for Diskify",
    previewMeta: "Strategy Proposal \u00B7 PDF",
    problem:
      "Diskify, a file management SaaS platform, needed strategic direction to identify target markets and develop a go-to-market roadmap.",
    approach:
      "Led a 4-person team conducting market analysis and competitive assessment. Evaluated segment attractiveness, selected real estate as the priority vertical, and defined 4 KPIs to track growth.",
    relevance:
      "Real estate presented the highest-potential segment based on location advantage, industry connections, and unmet needs for centralized file management.",
    impact:
      "Delivered a marketing strategy with segment prioritization, competitive positioning, KPI framework, and tactical recommendations for onboarding and visibility improvements.",
  },
  {
    title: (
      <>
        ProSmile:{" "}
        <span className="text-[19px]">
          Probiotic Toothpaste Business Proposal & Commercialization Strategy
        </span>
      </>
    ),
    date: "2024",
    tags: ["Biotech", "Commercialization", "FDA Regulatory", "IP Strategy"],
    href: "/ProSmile.Business_Proposal.pdf",
    coverImage: proSmileCover,
    previewLabel: "Paper Preview",
    previewTitle: "ProSmile Business Proposal",
    previewMeta: "Commercialization Strategy \u00B7 PDF",
    problem:
      "The oral healthcare market lacks a product that simultaneously prevents dental caries and whitens teeth without causing sensitivity — leaving a gap for a science-backed probiotic solution targeting 45.8% of Americans affected by oral caries.",
    approach:
      "Developed a full commercialization proposal for ProSmile, a probiotic alkaline collagen toothpaste using A12 bacteria. Conducted competitive analysis against Crest and Colgate, defined FDA regulatory pathway (NDA/BLA/IND), and outlined IP protection strategy.",
    relevance:
      "Targeted a projected $40.9B oral hygiene market, capturing dental caries and whitening segments — with a strategic Sensodyne partnership to accelerate market entry and build brand trust.",
    impact:
      "Delivered a full business proposal with financial projections ($20M Year 1 revenue, 50% annual growth), competitive positioning, regulatory roadmap, and long-term expansion into mouthwash and oral pill formats.",
  },
];

const ExperienceSection = () => (
  <section id="projects" className="section-padding scroll-mt-16">
    <div className="content-max">
      <AnimatedSection>
        <div className="section-divider">
          <div className="section-label">
            <span>03</span> Projects
          </div>
        </div>
      </AnimatedSection>

      <div className="space-y-8">
        {projects.map((project, i) => (
          <AnimatedSection key={project.href} delay={i * 0.1}>
            <ProjectCard
              title={project.title}
              date={project.date}
              tags={project.tags}
              href={project.href}
              coverImage={project.coverImage}
              coverPosition={project.coverPosition}
              previewLabel={project.previewLabel}
              previewTitle={project.previewTitle}
              previewMeta={project.previewMeta}
              details={[
                { label: "Opportunity", text: project.problem },
                { label: "Approach", text: project.approach },
                { label: "Market Relevance", text: project.relevance },
                { label: "Strategic Impact", text: project.impact },
              ]}
            />
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
