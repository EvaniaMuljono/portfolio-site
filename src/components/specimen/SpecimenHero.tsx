/**
 * Hero: headline + Eva's headshot, framed by the four textured key shapes.
 * The photo lives in /public/photos.
 */
const SpecimenHero = () => (
  <section className="hero">
    <div>
      <div className="kicker mono">
        <span>Biotech product management</span>
        <span>STEM MBA, SCU &rsquo;27</span>
      </div>
      <h1 className="cond">
        From <span className="b">data</span> into business decisions
        <svg className="htri" aria-hidden="true"><use href="#s-tri3" /></svg>
      </h1>
      <p>Three years in diagnostics, from production to R&amp;D. Now building the business side.</p>
      <div className="btns">
        <a className="btn solid" href="#contact">Reach out.</a>
        <a className="btn line" href="#work">See the work</a>
      </div>
    </div>

    <div>
      <div className="specimen">
        <div className="stage grainy hero-photo">
          <img src="/photos/eva-headshot.jpg" alt="Evania Muljono" loading="eager" />
        </div>
        <svg className="float f-dia" aria-hidden="true"><use href="#s-dia3" /></svg>
        <svg className="float f-tri" aria-hidden="true"><use href="#s-tri3" /></svg>
        <svg className="float f-sq" aria-hidden="true"><use href="#s-sq3" /></svg>
        <svg className="float f-sqg" viewBox="0 0 120 40" aria-hidden="true">
          <g filter="url(#roughL)">
            <path d="M5 21 C 18 3.5, 31 2.5, 43.5 19.5 S 69 37.5, 83.5 20.5 S 107 2.5, 115.5 17" fill="none" stroke="url(#tube)" strokeWidth="9" strokeLinecap="round" />
            <path d="M5 21 C 18 3.5, 31 2.5, 43.5 19.5 S 69 37.5, 83.5 20.5 S 107 2.5, 115.5 17" fill="none" stroke="#DCE6FA" strokeOpacity="0.45" strokeWidth="2.2" strokeLinecap="round" transform="translate(-0.8,-2)" />
          </g>
        </svg>
      </div>
      <div className="caption mono"><span>Evania Muljono</span><span>Milpitas, CA</span></div>
    </div>
  </section>
);

export default SpecimenHero;
