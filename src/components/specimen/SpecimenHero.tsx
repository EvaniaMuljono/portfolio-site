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
        <img className="float f-sqg" src="/shapes/squiggle.png" alt="" aria-hidden="true" />
      </div>
      <div className="caption mono"><span>Evania Muljono</span><span>Milpitas, CA</span></div>
    </div>
  </section>
);

export default SpecimenHero;
