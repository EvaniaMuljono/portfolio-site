import { Glyph } from "./ShapeSprite";

const SiteNav = () => (
  <nav className="site-nav">
    <a className="logo" href="#top">
      <Glyph name="dia" className="k-dia" style={{ width: 16, height: 16 }} />
      Evania Muljono
    </a>
    <ul>
      <li><a href="#about">About</a></li>
      <li><a href="#work">Work</a></li>
      <li><a href="#research">Research</a></li>
      <li><a href="#path">Path</a></li>
      <li><a href="/Evania_Muljono_Resume.pdf" download="Evania_Muljono_Resume.pdf">Résumé</a></li>
      <li><a href="#contact" className="cta">Reach out</a></li>
    </ul>
  </nav>
);

export default SiteNav;
