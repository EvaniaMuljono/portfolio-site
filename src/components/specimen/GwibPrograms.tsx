import { Glyph } from "./ShapeSprite";

/**
 * Programs Eva ran as co-president of Graduate Women in Business (SCU).
 * Numbers come from Luma (RSVPs, check-ins) and GWiB post-event surveys. Only use real numbers.
 * Every card has the same structure so they line up: RSVPs, check-in rate (checked in / RSVPs, rounded), and one short note.
 */
type Program = {
  date: string;
  kind: string;
  title: string;
  who: string;
  url: string;
  stats: [{ big: string; label: string }, { big: string; label: string }];
  note: string;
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
      { big: "55%", label: "Checked in" },
    ],
    note: "28 checked in · 2 attendees joined GWiB",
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
    note: "35 checked in · With the HPE Bay Area Women's Network",
  },
  {
    date: "Nov 6, 2026",
    kind: "Keynote + panel",
    title: "Women of SaaS: Leading the AI-First Team",
    who: "GWiB x Women of SaaS, Santa Clara University",
    url: "https://luma.com/v6kmj9pq",
    stats: [
      { big: "135", label: "RSVPs" },
      { big: "36%", label: "Checked in" },
    ],
    note: "49 checked in · Co-hosted with Women of SaaS",
  },
];

// One photo per event, under its card in the same order
const PHOTOS = [
  { src: "/photos/personal-branding.jpg", alt: "Eva opening the Personal Branding workshop with Jeanel Carlson", caption: "Fig. 1 · Opening the Personal Branding workshop with Jeanel Carlson" },
  { src: "/photos/hpe-tour.jpg", alt: "GWiB members and HPE guest speakers at the HPE Customer Innovation Center", caption: "Fig. 2 · HPE Campus Tour with the HPE Bay Area Women's Network" },
  { src: "/photos/women-of-saas.jpg", alt: "Eva opening the GWiB and Women of SaaS keynote and panel", caption: "Fig. 3 · Opening the GWiB x Women of SaaS keynote and panel" },
];

// Exact comment from the Personal Branding post-event survey
const QUOTE = { text: "Loved it, very insightful and enjoyed the engagement.", source: "Personal Branding attendee" };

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
            <span><Glyph name="sqg" className="k-sqg" /><Glyph name="sq" className="k-sq" />{p.kind}</span>
            <span>{p.date}</span>
          </div>
          <div className="prog-name">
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
          <p className="prog-note">{p.note}</p>
          <a className="prog-link mono" href={p.url} target="_blank" rel="noopener noreferrer">Event page on Luma &rarr;</a>
        </article>
      ))}
    </div>
    <div className="prog-figs">
      {PHOTOS.map((f) => (
        <figure className="fig" key={f.src}>
          <div className="ph"><img src={f.src} alt={f.alt} loading="lazy" /></div>
          <figcaption className="mono">{f.caption}</figcaption>
        </figure>
      ))}
    </div>
    <p className="prog-quote">
      &ldquo;{QUOTE.text}&rdquo; <span className="mono">{QUOTE.source}</span>
    </p>
  </section>
);

export default GwibPrograms;
