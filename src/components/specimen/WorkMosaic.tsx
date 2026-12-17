/**
 * Selected work. Each tile's art is built from the shape key
 * (triangle = strategy, diamond = regulatory, square = building, squiggle = people)
 * and moves on hover. "Case file" opens the full write-up over the tile.
 * Positions and hover motion live in specimen.css (.t1 ... .t5).
 */
import { useState, type ReactNode } from "react";

type Tile = {
  cls: string;
  tag: string;
  title: string;
  line: string;
  result: string;
  pdf?: string; // file in /public, opens in a new tab
  link?: { href: string; label: string }; // external page; makes the whole tile clickable
  caseFile?: { label: string; text: string }[];
  art: ReactNode;
};

const TILES: Tile[] = [
  {
    cls: "t1",
    tag: "Strategy · Nov 2025",
    title: "OmicXHealth",
    line: "Advised a cancer diagnostics startup on go-to-market.",
    result: "Benchmarked Guardant and GRAIL",
    pdf: "/Business_Plan_Proposal_OmicXHealth.pdf",
    caseFile: [
      { label: "Opportunity", text: "Help an early-stage AI cancer diagnostics startup (via SCU's BEACH Program) make its business plan investor-ready." },
      { label: "Approach", text: "Benchmarked the plan against Guardant Health and GRAIL, finding gaps in go-to-market, clinical validation, team, financials and pitch delivery." },
      { label: "Market relevance", text: "Oncology diagnostics is led by well-funded players like Guardant and GRAIL, so a new entrant needs a sharp, specific plan." },
      { label: "Strategic impact", text: "Delivered go-to-market and investor-readiness recommendations across five workstreams, including lab and pharma partnerships." },
    ],
    art: (
      <>
        <div className="tri ta" /><div className="tri tb" /><div className="tri tc" /><div className="tri td" /><div className="dia da" />
      </>
    ),
  },
  {
    cls: "t2",
    tag: "Growth · 2026",
    title: "Trifetch AI",
    line: "Added an AI voice agent to the website to convert more visitors.",
    result: "21 inbound leads while live",
    link: { href: "https://www.linkedin.com/feed/update/urn:li:activity:7501361331619569664/", label: "LinkedIn post" },
    art: (
      <>
        <svg className="sqg" viewBox="0 0 300 120">
          <defs>
            <linearGradient id="sqgA" x1="0" x2="1">
              <stop offset="0" stopColor="#7F9BDB" /><stop offset=".55" stopColor="#E99BBE" /><stop offset="1" stopColor="#FD8973" />
            </linearGradient>
          </defs>
          <path d="M0 60 C 25 5, 50 5, 75 60 S 125 115, 150 60 S 200 5, 225 60 S 275 115, 300 60" fill="none" stroke="url(#sqgA)" strokeWidth="20" strokeLinecap="round" />
        </svg>
        <div className="sa" /><div className="sb" /><div className="sc" />
      </>
    ),
  },
  {
    cls: "t3",
    tag: "Product design · Mar 2026",
    title: "The Forge Tool",
    line: "A CrossFit 20th Anniversary product, tested in 5 customer interviews.",
    result: "$28 price, 2.1x to 2.8x unit cost",
    pdf: "/MakerChallenge_PhaseA_RGB.pdf",
    caseFile: [
      { label: "Opportunity", text: "Design and commercialize a commemorative recovery product for the CrossFit Games 20th Anniversary, filling a gap in CrossFit's official product lineup where no branded recovery tools currently exist." },
      { label: "Approach", text: "As product lead on a 3-person MBA team, ran customer validation interviews, competitive benchmarking, stakeholder outreach with CrossFit's brand POC, and fabrication feasibility assessment at SCU's Maker Lab." },
      { label: "Market relevance", text: "Recovery tools are standard in CrossFit training, yet CrossFit's official store has no dedicated recovery product. The 20th anniversary creates a limited-window commercial opportunity combining function with commemorative value." },
      { label: "Strategic impact", text: "Delivered a full Phase A proposal with product spec, a $28 price point at 2.1x to 2.8x all-in unit cost, bulk cost modeling from 100 to 450 units, and a phased marketing rollout across three sales venues." },
    ],
    art: (
      <>
        <div className="tri ta" /><div className="tri tb" /><div className="tri tc" />
        <svg className="sqg" viewBox="0 0 120 30">
          <path d="M2 15 C 14 2, 26 2, 36 15 S 58 28, 70 15 S 94 2, 118 14" fill="none" stroke="#003A6C" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </>
    ),
  },
  {
    cls: "t4",
    tag: "Commercialization · 2020",
    title: "ProSmile",
    line: "Taking a probiotic toothpaste to market.",
    result: "$40.9B market, $20M Year 1 plan",
    pdf: "/ProSmile.Business_Proposal.pdf",
    caseFile: [
      { label: "Opportunity", text: "The oral healthcare market lacks a product that simultaneously prevents dental caries and whitens teeth without causing sensitivity, leaving a gap for a science-backed probiotic solution targeting 45.8% of Americans affected by oral caries." },
      { label: "Approach", text: "Developed a full commercialization proposal for ProSmile, a probiotic alkaline collagen toothpaste using A12 bacteria. Conducted competitive analysis against Crest and Colgate, defined the FDA regulatory pathway (NDA/BLA/IND), and outlined IP protection strategy." },
      { label: "Market relevance", text: "Targeted a projected $40.9B oral hygiene market, capturing dental caries and whitening segments, with a strategic Sensodyne partnership to accelerate market entry and build brand trust." },
      { label: "Strategic impact", text: "Delivered a full business proposal with financial projections ($20M Year 1 revenue, 50% annual growth for 4 years), competitive positioning, regulatory roadmap, and long-term expansion into mouthwash and oral pill formats." },
    ],
    art: (
      <>
        <div className="dia da" /><div className="dia db" /><div className="dia dc" /><div className="tri ta" /><div className="tri tb" />
      </>
    ),
  },
  {
    cls: "t5",
    tag: "Market strategy · Dec 2025",
    title: "Diskify",
    line: "Go-to-market for a file management SaaS.",
    result: "Led GTM, chose real estate, set 4 KPIs",
    pdf: "/Diskify.pdf",
    caseFile: [
      { label: "Opportunity", text: "Diskify, a file management SaaS platform, needed strategic direction to identify target markets and develop a go-to-market roadmap." },
      { label: "Approach", text: "Led go-to-market strategy on a 4-person team, running market analysis and competitive assessment. Evaluated segment attractiveness, selected real estate as the priority vertical, and defined 4 KPIs to track growth." },
      { label: "Market relevance", text: "Real estate presented the highest-potential segment based on location advantage, industry connections, and unmet needs for centralized file management." },
      { label: "Strategic impact", text: "Delivered a marketing strategy with segment prioritization, competitive positioning, KPI framework, and tactical recommendations for onboarding and visibility improvements." },
    ],
    art: (
      <>
        <div className="tri ta" /><div className="tri tb" /><div className="sa" />
        <svg className="sqg" viewBox="0 0 120 30">
          <path d="M2 15 C 14 2, 26 2, 36 15 S 58 28, 70 15 S 94 2, 118 14" fill="none" stroke="#FFBF65" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </>
    ),
  },
];

const WorkTile = ({ t }: { t: Tile }) => {
  const [open, setOpen] = useState(false);
  return (
    <article className={`tile ${t.cls} grainy${t.link ? " linked" : ""}`}>
      {t.link && (
        <a className="tile-link" href={t.link.href} target="_blank" rel="noopener noreferrer" aria-label={`${t.title}: ${t.link.label}`} />
      )}
      <div className="art" aria-hidden="true">{t.art}</div>
      <div className="top mono"><span>{t.tag}</span></div>
      <div className="bot">
        <h3 className="cond">{t.title}</h3>
        <p>{t.line}</p>
        <div className="res"><span className="mono">Result</span><span>{t.result}</span></div>
        {(t.caseFile || t.pdf || t.link) && (
          <div className="acts">
            {t.caseFile && (
              <button type="button" className="act" aria-expanded={open} onClick={() => setOpen(true)}>Case file +</button>
            )}
            {t.pdf && (
              <a className="act" href={t.pdf} target="_blank" rel="noopener noreferrer">PDF &rarr;</a>
            )}
            {t.link && (
              <a className="act" href={t.link.href} target="_blank" rel="noopener noreferrer">{t.link.label} &rarr;</a>
            )}
          </div>
        )}
      </div>
      {open && t.caseFile && (
        <div className="panel" role="region" aria-label={`${t.title} case file`} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
          <div className="ttl">
            <b className="cond">{t.title}</b>
            <button type="button" className="act" onClick={() => setOpen(false)} autoFocus>Close &times;</button>
          </div>
          <dl>
            {t.caseFile.map((c) => (
              <div key={c.label}><dt>{c.label}</dt><dd>{c.text}</dd></div>
            ))}
          </dl>
        </div>
      )}
    </article>
  );
};

const WorkMosaic = () => (
  <section className="sec" id="work">
    <div className="sec-head">
      <h2 className="cond">Selected work</h2>
      <p>Shapes = skills used.</p>
    </div>
    <div className="mosaic">
      {TILES.map((t) => <WorkTile key={t.title} t={t} />)}
    </div>
  </section>
);

export default WorkMosaic;
