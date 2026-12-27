import { useEffect, useRef } from "react";
import { Glyph } from "./ShapeSprite";

// Career path in order. The ribbon text and the timeline below it both come from here.
const STEPS: { years: string; shapes: string[]; name: string; detail: string; ribbon: string }[] = [
  { years: "2019 to 21", shapes: ["dia"], name: "UC Davis", detail: "B.S. Biotechnology", ribbon: "UC Davis" },
  { years: "2021", shapes: ["tri"], name: "PT SMART, Jakarta", detail: "Bioinformatics", ribbon: "PT SMART, Jakarta" },
  { years: "2021", shapes: ["tri"], name: "Sundaresan Lab", detail: "Data analytics", ribbon: "Sundaresan Lab" },
  { years: "2022 to 23", shapes: ["sq"], name: "Lin-Zhi, production", detail: "Manufacturing", ribbon: "Lin-Zhi production" },
  { years: "2023 to 25", shapes: ["dia", "sq"], name: "Lin-Zhi, R&D", detail: "CLIA, 510(k)", ribbon: "Lin-Zhi R&D, 510(k)" },
  { years: "2025 to 27", shapes: ["tri", "sqg"], name: "SCU Leavey", detail: "STEM MBA", ribbon: "SCU MBA" },
  { years: "2026", shapes: ["sq", "sqg"], name: "Trifetch AI", detail: "Growth, GTM", ribbon: "Trifetch AI" },
];

const RIBBON_TEXT = [...STEPS.map((s) => s.ribbon), "Next: your team"].join(" → ");

const PathSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const textRef = useRef<SVGTextElement>(null);
  const textPathRef = useRef<SVGTextPathElement>(null);

  // The words travel along the ribbon only as the visitor scrolls through this section
  useEffect(() => {
    const sec = sectionRef.current, path = pathRef.current, text = textRef.current, tp = textPathRef.current;
    if (!sec || !path || !text || !tp) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // endLen: how far along the ribbon the text should finish. The ribbon runs off the right edge,
    // so stop where it is still on screen (x = 1290 of the 1400-wide drawing) and "Next: your team" stays readable.
    let endLen = 0, textLen = 0, ticking = false;
    const measure = () => {
      const total = path.getTotalLength();
      let lo = 0, hi = total;
      for (let i = 0; i < 30; i++) {
        const mid = (lo + hi) / 2;
        if (path.getPointAtLength(mid).x < 1290) lo = mid; else hi = mid;
      }
      endLen = lo;
      textLen = text.getComputedTextLength();
    };
    const update = () => {
      ticking = false;
      // Progress follows the ribbon itself: starts as it comes up from the bottom of the screen,
      // finishes ("Next: your team" in view) by the time the ribbon reaches the top 10% of the screen.
      const rect = (path.ownerSVGElement ?? sec).getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.9)));
      const startA = 30;
      const startB = endLen - textLen;
      tp.setAttribute("startOffset", String(startA + (startB - startA) * p));
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    const onResize = () => { measure(); onScroll(); };

    let cancelled = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (cancelled) return;
      measure();
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);
    });
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="path-sec" id="path" ref={sectionRef}>
      <div className="wrap">
        <div className="path-top">
          <div>
            <span className="lbl mono">Path</span>
            <h2 className="cond">Lab first.<br /><em>Market</em> next.</h2>
          </div>
          <div className="vision">
            <p>I started in the lab, where you ask why before assuming anything. Then I wanted to know how a discovery actually reaches people, so I moved into business to give the science more reach.</p>
            <p className="last">Turning lab discoveries into products patients can use.</p>
          </div>
        </div>
      </div>

      <svg className="ribbon" viewBox="0 0 1400 320" aria-hidden="true">
        <defs>
          <linearGradient id="rib" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1400" y2="0">
            <stop offset="0" stopColor="#7F9BDB" />
            <stop offset="0.22" stopColor="#CCD5DA" />
            <stop offset="0.42" stopColor="#E99BBE" />
            <stop offset="0.62" stopColor="#FD8973" />
            <stop offset="0.80" stopColor="#FFBF65" />
            <stop offset="1" stopColor="#F25C2A" />
          </linearGradient>
          <filter id="grit" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} result="n" />
            <feColorMatrix in="n" type="saturate" values="0" result="g" />
            <feComposite in="SourceGraphic" in2="g" operator="arithmetic" k1={0} k2={1} k3={-0.32} k4={0.12} result="m" />
            <feComposite in="m" in2="SourceGraphic" operator="in" />
          </filter>
        </defs>
        <path
          id="ribpath"
          ref={pathRef}
          d="M -40 190 C 120 40, 240 30, 330 160 S 540 300, 650 165 S 860 20, 970 160 S 1180 300, 1290 150 S 1420 60, 1460 110"
          fill="none"
          stroke="url(#rib)"
          strokeWidth="74"
          strokeLinecap="round"
          filter="url(#grit)"
        />
        <text dy="12" ref={textRef}>
          <textPath ref={textPathRef} href="#ribpath" startOffset="30">{RIBBON_TEXT}</textPath>
        </text>
      </svg>

      <div className="wrap">
        <div className="timeline">
          {STEPS.map((s) => (
            <div className="step" key={s.name}>
              <span className="yr mono">{s.years}</span>
              <span className="gs">{s.shapes.map((sh) => <Glyph key={sh} name={sh} className={`k-${sh}`} />)}</span>
              <b>{s.name}</b>
              <span className="d">{s.detail}</span>
            </div>
          ))}
          <div className="step next">
            <span className="yr mono">Next</span>
            <span className="gs">{["dia", "tri", "sq", "sqg"].map((sh) => <Glyph key={sh} name={sh} className={`k-${sh}`} />)}</span>
            <b>Your team</b>
            <span className="d">Product + strategy</span>
          </div>
        </div>
        <div className="path-figs">
          <figure className="fig">
            <div className="ph"><img src="/photos/linzhi-team.jpg" alt="Eva with her Lin-Zhi International colleagues" loading="lazy" style={{ objectPosition: "center 70%" }} /></div>
            <figcaption className="mono">Fig. 4 · The Lin-Zhi International team, 2025</figcaption>
          </figure>
          <figure className="fig">
            <div className="ph"><img src="/photos/idea-lab.jpg" alt="Eva and her team presenting CampusConnect at the Bronco Ventures Idea Lab" loading="lazy" /></div>
            <figcaption className="mono">Fig. 5 · Pitching CampusConnect at the Bronco Ventures Idea Lab, SCU</figcaption>
          </figure>
          <figure className="fig">
            <div className="ph"><img src="/photos/boba-pitch.jpg" alt="Eva pitching her gut-healthy boba concept" loading="lazy" style={{ objectPosition: "center 35%" }} /></div>
            <figcaption className="mono">Fig. 6 · Pitching my gut-healthy boba concept, SCU</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default PathSection;
