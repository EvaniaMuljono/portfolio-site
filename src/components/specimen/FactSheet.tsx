import type { CSSProperties } from "react";
import { Glyph } from "./ShapeSprite";

// The 30-second version. Edit the facts here; colors come from fc-1 ... fc-6 in specimen.css.
const FACTS: { shape: string; shapeStyle?: CSSProperties; source: string; big: string; label: string }[] = [
  { shape: "dia", source: "Lin-Zhi · 2023 to 25", big: "510(k)", label: "Dual-assay FDA submission work" },
  { shape: "dia", shapeStyle: { color: "var(--ink)" }, source: "200 / 300 ng/mL", big: "Dual-assay CLIA", label: "Fully validated" },
  { shape: "sq", source: "Trifetch · 2026", big: "Launched", label: "AI voice agent on site, for conversion" },
  { shape: "sqg", source: "360° review · 2026", big: "10/10", label: "Respect score from my manager and 4 coworkers" },
  { shape: "tri", source: "SCU Leavey · ’27", big: "3.86", label: "STEM MBA GPA" },
  { shape: "sqg", source: "Fluent", big: "EN / ID", label: "English, Bahasa Indonesia" },
];

const FactSheet = () => (
  <section className="facts" aria-label="Thirty second summary">
    <div className="facts-grid">
      {FACTS.map((f, i) => (
        <div className={`fc fc-${i + 1}`} key={f.big}>
          <div className="src mono">
            <Glyph name={f.shape} className={`k-${f.shape}`} style={f.shapeStyle} />
            {f.source}
          </div>
          <div>
            <b className="cond">{f.big}</b>
            <span className="l">{f.label}</span>
          </div>
        </div>
      ))}
    </div>
    <div className="facts-foot mono"><span>Ciocca Center grad advisor</span></div>
  </section>
);

export default FactSheet;
