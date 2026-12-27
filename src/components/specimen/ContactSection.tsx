import { Glyph } from "./ShapeSprite";
import ContactForm from "./ContactForm";

// Résumé PDF lives in /public. To update it, replace Evania_Muljono_Resume.pdf with a new file of the same name.
const ContactSection = () => (
  <section className="contact grainy" id="contact">
    <figure className="fig">
      <div className="ph"><img src="/photos/eva-headshot.jpg" alt="" loading="lazy" /></div>
    </figure>
    <div>
      <h2 className="cond">Reach<br /><em>out.</em></h2>
      <p>Summer 2027 internships in biotech product and strategy, with an eye to full-time after I graduate. Bay Area.</p>
      <div className="btns">
        <a className="btn solid" href="/Evania_Muljono_Resume.pdf" download="Evania_Muljono_Resume.pdf">Résumé &darr;</a>
        <a className="btn line" href="https://www.linkedin.com/in/evania-muljono" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="btn line" href="https://github.com/EvaniaMuljono" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
      <div className="addr mono">evania.muljono8@gmail.com</div>
    </div>
    <div className="team-wrap">
      <div className="team" role="img" aria-label="Four skill shapes, then all four together for your team">
        <div className="cell"><Glyph name="dia3" /></div>
        <div className="cell"><Glyph name="tri3" /></div>
        <div className="cell"><Glyph name="sq3" /></div>
        <div className="cell"><Glyph name="sqg3" /></div>
        <div className="cell all">
          <Glyph name="dia3" /><Glyph name="tri3" /><Glyph name="sq3" /><Glyph name="sqg3" />
        </div>
      </div>
      <div className="team-cap mono"><span>What I bring</span><span>Your team</span></div>
    </div>
    <ContactForm />
  </section>
);

export const SiteFooter = () => (
  <footer className="site-foot mono">
    <span>&copy; 2026 Evania Muljono</span>
    <span>SCU Leavey School of Business · MBA &rsquo;27</span>
  </footer>
);

export default ContactSection;
