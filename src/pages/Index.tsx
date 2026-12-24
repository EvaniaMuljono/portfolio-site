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
import CurrentlySection from "@/components/specimen/CurrentlySection";
import ContactSection, { SiteFooter } from "@/components/specimen/ContactSection";

// Specimen redesign (Dec 2026).
// Order: hero, shape key, peer review, experience + education, 30-second facts, work, GWiB programs, research, path, currently, contact.
// ValuesSection.tsx is kept but not shown (cut Dec 2026).
// The previous design's components are still in src/components and in git history on main.
const Index = () => (
  <>
    <ShapeSprite />
    <SiteNav />
    <main className="wrap" id="top">
      <SpecimenHero />
      <ShapeKey />
      <PeerReview />
      <AboutIntro />
      <FactSheet />
      <WorkMosaic />
      <GwibPrograms />
      <ResearchSection />
    </main>
    <PathSection />
    <main className="wrap">
      <CurrentlySection />
      <ContactSection />
      <SiteFooter />
    </main>
  </>
);

export default Index;
