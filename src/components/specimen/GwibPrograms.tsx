import { Glyph } from "./ShapeSprite";

/**
 * Programs Eva ran as co-president of Graduate Women in Business (SCU).
 * Numbers come from Luma (RSVPs, check-ins) and GWiB post-event surveys. Only use real numbers;
 * leave a stat out until it is confirmed. Quotes are exact survey comments, unattributed.
 */
type Program = {
  date: string;
  kind: string;
  title: string;
  who: string;
  url: string;
  stats: { big: string; label: string }[];
  quote?: string;
  quoteSource?: string;
};

const PROGRAMS: Program[] = [
  {
    date: "Sep 29, 2026",
    kind: "Workshop",
    title: "Personal Branding with Jeanel Carlson",
    who: "Co-founder, OakBloom Marketing",
    url: "https://luma.com/gokm1p0y",
    stats: [
      { big: "51", label: "RSVPs" },
      { big: "4.4/5", label: "Avg rating, 10 surveys" },
      { big: "2", label: "New members" },
    ],
    quote: "Loved it, very insightful and enjoyed the engagement.",
    quoteSource: "Post-event survey",
  },
  {
    date: "Oct 9, 2026",
    kind: "Company visit",
    title: "HPE Campus Tour",
    who: "Customer Innovation Center, San Jose",
    url: "https://luma.com/c5o0qrpz",
    stats: [
      { big: "35", label: "RSVPs" },
      { big: "100%", label: "Checked in" },
    ],
  },
  {
    date: "Nov 6, 2026",
    kind: "Panel, co-hosted",
    title: "Women of SaaS: Leading the AI-First Team",
    who: "With Women of SaaS, at SCU",
    url: "https://luma.com/v6kmj9pq",
    stats: [
      { big: "135", label: "RSVPs" },
      { big: "49", label: "Checked in" },
    ],
  },
];

const GwibPrograms = () => (
  <section className="sec" id="leadership">
    <div className="sec-head">
      <h2 className="cond">Programs I ran</h2>
      <p>As co-president, Graduate Women in Business, SCU. 31 new members since I started.</p>
    </div>
    <div className="programs">
      {PROGRAMS.map((p, i) => (
        <article className={`prog g${i + 1} grainy`} key={p.title}>
          <div className="prog-top mono">
            <span><Glyph name="sqg" className="k-sqg" />{p.kind}</span>
            <span>{p.date}</span>
          </div>
          <div>
            <h3 className="cond">{p.title}</h3>
            <span className="who">{p.who}</span>
          </div>
          <div className="prog-stats">
            {p.stats.map((s) => (
              <div key={s.label}>
                <b className="cond">{s.big}</b>
                <span className="mono">{s.label}</span>
              </div>
            ))}
          </div>
          {p.quote && (
            <blockquote>
              &ldquo;{p.quote}&rdquo;
              {p.quoteSource && <span className="mono">{p.quoteSource}</span>}
            </blockquote>
          )}
          <a className="prog-link mono" href={p.url} target="_blank" rel="noopener noreferrer">Event page on Luma &rarr;</a>
        </article>
      ))}
    </div>
  </section>
);

export default GwibPrograms;
