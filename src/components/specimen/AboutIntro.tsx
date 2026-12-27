import { Glyph } from "./ShapeSprite";

// About: experience (work + leadership) and education, one line each. The headshot is in the hero.
const ROLES = [
  { shapes: ["sq", "sqg"], name: "Trifetch AI", what: "Growth Intern", years: "Summer 2026" },
  { shapes: ["tri"], name: "Leavey School of Business", what: "Research Assistant to Prof. Michael Santoro", years: "2025 to 2026" },
  { shapes: ["dia", "sq"], name: "Lin-Zhi International", what: "Production to Development Associate, R&D", years: "2022 to 2025" },
  { shapes: ["sqg", "sq"], name: "Graduate Women in Business", what: "Co-President, SCU", years: "2026 to now" },
];

const EDUCATION = [
  { name: "Santa Clara University", what: "STEM MBA", years: "2027" },
  { name: "UC Davis", what: "B.S. Biotechnology, cum laude", years: "2021" },
];

const AboutIntro = () => (
  <section className="about" id="about">
    <div className="blk blk-work grainy">
      <span className="mono">Experience</span>
      {ROLES.map((r) => (
        <div className="row" key={r.name}>
          <b>{r.shapes.map((sh) => <Glyph key={sh} name={sh} className={`k-${sh}`} />)}{r.name}</b>
          <span className="yr mono">{r.years}</span>
          <span className="sub">{r.what}</span>
        </div>
      ))}
    </div>

    <div className="blk blk-edu grainy">
      <span className="mono">Education</span>
      {EDUCATION.map((e) => (
        <div className="row" key={e.name}>
          <b>{e.name}</b>
          <span className="yr mono">{e.years}</span>
          <span className="sub">{e.what}</span>
        </div>
      ))}
    </div>
  </section>
);

export default AboutIntro;
