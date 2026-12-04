import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";

const papers = [
  {
    titleJsx: (
      <>
        The Effectivity of RNAi in the Knockdown of Characterized Meiotic
        Genetic Mutations in <em>C. elegans</em>
      </>
    ),
    date: "2023",
    tags: ["RNAi", "C. elegans", "Functional Genomics", "Meiosis"],
    href: "/C_elegans.RNAi.GroupReport.pdf",
    previewLabel: "Research Paper",
    previewTitle: "RNAi Knockdown of Meiotic Mutations in C. elegans",
    previewMeta: "Undergraduate Research \u00B7 Biotech/Life Sciences \u00B7 PDF",
    question: (
      <>
        Can RNAi effectively knockdown ZIM-1 to study its role in{" "}
        <em>C. elegans</em> meiosis?
      </>
    ),
    methodology: (
      <>
        Fed RNAi constructs targeting ZIM-1 via <em>E. coli</em> HT115;
        measured fractional lethality across treatment and control groups using
        chi-square statistical analysis.
      </>
    ),
    findings:
      "ZIM-1 fractional lethality (0.922) closely matched positive control SYP-2 (0.996); p-value of 0.942 confirmed high RNAi efficacy.",
    significance:
      "Validated RNAi as an effective functional genomics tool for studying meiotic gene function in model organisms.",
  },
  {
    titleJsx: "Ethical Complications in Relation to Gene-Edited Humans",
    date: "2019",
    tags: ["CRISPR-Cas9", "Bioethics", "Gene Editing Policy"],
    href: "/EvaniaMuljono_BIT171_FINAL_PAPER.pdf",
    previewLabel: "Research Paper",
    previewTitle: "Ethical Complications in Gene-Edited Humans",
    previewMeta: "Undergraduate Research \u00B7 Biotech Ethics & Policy \u00B7 PDF",
    question:
      "Should human genome editing via CRISPR-Cas9 continue given current ethical, psychological, and technical limitations?",
    methodology:
      "Conducted stakeholder analysis across scientists, funders, parents, and gene-edited individuals; applied comparative consequence analysis to evaluate risks vs. benefits of continuing human gene-editing research.",
    findings:
      "CRISPR-Cas9 off-target effects, psychological risks to engineered individuals, and insufficient ethical governance present risks that outweigh current benefits of human-specific gene editing.",
    significance:
      "Argues for a moratorium on human gene editing until specificity tools advance — drawing on the He Jiankui case, NIH funding priorities, and CRISPR research trajectory.",
  },
];

const ResearchSection = () => (
  <section id="research" className="section-padding scroll-mt-16">
    <div className="content-max">
      <AnimatedSection>
        <div className="section-divider">
          <div className="section-label">
            <span>04</span> Academic Research
          </div>
        </div>
      </AnimatedSection>

      <div className="space-y-8">
        {papers.map((paper, i) => (
          <AnimatedSection key={paper.href} delay={(i + 1) * 0.1}>
            <ProjectCard
              title={paper.titleJsx}
              date={paper.date}
              tags={paper.tags}
              href={paper.href}
              previewLabel={paper.previewLabel}
              previewTitle={paper.previewTitle}
              previewMeta={paper.previewMeta}
              details={[
                { label: "Research Question", text: paper.question },
                { label: "Methodology", text: paper.methodology },
                { label: "Findings", text: paper.findings },
                { label: "Significance", text: paper.significance },
              ]}
            />
          </AnimatedSection>
        ))}
      </div>
    </div>
  </section>
);

export default ResearchSection;
