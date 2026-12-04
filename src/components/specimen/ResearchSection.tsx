// Academic research. PDFs live in /public.
const PAPERS = [
  {
    cls: "p1",
    art: (<><div className="dia da" /><div className="dia db" /><div className="dia dc" /></>),
    year: "2021",
    kind: "Functional genomics",
    title: (<>RNAi knockdown of ZIM-1 in <em>C. elegans</em></>),
    finding: "RNAi matched the positive control: 0.922 vs 0.996 lethality.",
    pdf: "/C_elegans.RNAi.GroupReport.pdf",
  },
  {
    cls: "p2",
    art: (<><div className="dia da" /><div className="tri ta" /><div className="tri tb" /></>),
    year: "2019",
    kind: "Bioethics and policy",
    title: "The ethics of gene-edited humans",
    finding: "Argues for a moratorium until CRISPR precision improves.",
    pdf: "/EvaniaMuljono_BIT171_FINAL_PAPER.pdf",
  },
];

const ResearchSection = () => (
  <section className="sec" id="research">
    <div className="sec-head">
      <h2 className="cond">Research</h2>
    </div>
    <div className="papers">
      {PAPERS.map((p) => (
        <article className={`paper ${p.cls} grainy`} key={p.pdf}>
          <div className="art" aria-hidden="true">{p.art}</div>
          <div className="top mono"><span>{p.kind}</span><span>{p.year}</span></div>
          <h3 className="cond">{p.title}</h3>
          <p className="finding">{p.finding}</p>
          <a className="pdf" href={p.pdf} target="_blank" rel="noopener noreferrer">Read the paper &rarr;</a>
        </article>
      ))}
    </div>
  </section>
);

export default ResearchSection;
