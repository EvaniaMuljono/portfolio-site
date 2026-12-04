import ShapeSprite from "@/components/specimen/ShapeSprite";
import SiteNav from "@/components/specimen/SiteNav";
import SpecimenHero from "@/components/specimen/SpecimenHero";
import ShapeKey from "@/components/specimen/ShapeKey";
import AboutIntro from "@/components/specimen/AboutIntro";
import FactSheet from "@/components/specimen/FactSheet";
import WorkMosaic from "@/components/specimen/WorkMosaic";
import PeerReview from "@/components/specimen/PeerReview";
import GwibPrograms from "@/components/specimen/GwibPrograms";
import ResearchSection from "@/components/specimen/ResearchSection";
import PathSection from "@/components/specimen/PathSection";
import ValuesSection from "@/components/specimen/ValuesSection";
import CurrentlySection from "@/components/specimen/CurrentlySection";
import ContactSection, { SiteFooter } from "@/components/specimen/ContactSection";

// Specimen redesign (Dec 2026).
// Order: hero, shape key, about, 30-second facts, work, peer review (hidden until quotes exist), GWiB programs, research, path, values, currently, contact.
// The previous design's components are still in src/components and in git history on main.
const Index = () => (
  <>
    <ShapeSprite />
    <SiteNav />
    <main className="wrap" id="top">
      <SpecimenHero />
      <ShapeKey />
      <AboutIntro />
      <FactSheet />
      <WorkMosaic />
      <PeerReview />
      <GwibPrograms />
      <ResearchSection />
    </main>
    <PathSection />
    <main className="wrap">
      <ValuesSection />
      <CurrentlySection />
      <ContactSection />
      <SiteFooter />
    </main>
  </>
);

export default Index;
