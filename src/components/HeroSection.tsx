import { motion, MotionValue } from "framer-motion";

export const DNAHelix = () => (
  <motion.div
    className="absolute pointer-events-none select-none"
    style={{ top: "-10%", right: -300, rotate: 55, opacity: 0.18, filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.15))" }}
    animate={{ y: [0, -10, 0] }}
    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
  >
    <svg width="320" height="1260" viewBox="0 0 100 660" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="helix-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="12%" stopColor="white" stopOpacity="1" />
          <stop offset="88%" stopColor="white" stopOpacity="1" />
          <stop offset="100%" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id="helix-mask">
          <rect width="100" height="660" fill="url(#helix-fade)" />
        </mask>
      </defs>
      <g mask="url(#helix-mask)">
      <path
        d="M 50 0 C 90 20, 90 60, 50 80 C 10 100, 10 140, 50 160 C 90 180, 90 220, 50 240 C 10 260, 10 300, 50 320 C 90 340, 90 380, 50 400 C 10 420, 10 460, 50 480 C 90 500, 90 540, 50 560 C 10 580, 10 620, 50 640 C 90 660, 90 660, 50 660"
        stroke="hsl(158 30% 20%)" strokeWidth="3" strokeLinecap="round" fill="none"
      />
      <path
        d="M 50 0 C 10 20, 10 60, 50 80 C 90 100, 90 140, 50 160 C 10 180, 10 220, 50 240 C 90 260, 90 300, 50 320 C 10 340, 10 380, 50 400 C 90 420, 90 460, 50 480 C 10 500, 10 540, 50 560 C 90 580, 90 620, 50 640 C 10 660, 10 660, 50 660"
        stroke="hsl(33 25% 40%)" strokeWidth="3" strokeLinecap="round" fill="none"
      />
      {[40, 120, 200, 280, 360, 440, 520, 600].map((y) => (
        <line key={y} x1="14" y1={y} x2="86" y2={y} stroke="hsl(158 30% 24%)" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      ))}
      {[40, 120, 200, 280, 360, 440, 520, 600].map((y) => (
        <g key={`dot-${y}`}>
          <circle cx="14" cy={y} r="3.5" fill="hsl(158 30% 20%)" />
          <circle cx="86" cy={y} r="3.5" fill="hsl(33 25% 40%)" />
        </g>
      ))}
      </g>
    </svg>
  </motion.div>
);

interface HeroSectionProps {
  scrollHintOpacity?: MotionValue<number>;
}

const HeroSection = ({ scrollHintOpacity }: HeroSectionProps) => {
  return (
    <section className="relative flex-1 flex flex-col justify-center px-6 md:px-8 lg:px-10">
      <div className="max-w-[900px] relative z-10">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="heading-display mb-4 text-[hsl(158,40%,14%)]"
        >
          Evania A. Muljono
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="font-mono text-[0.68rem] font-light uppercase tracking-[0.15em] text-primary mb-14 flex items-center gap-4"
        >
          <span className="inline-block w-8 h-[0.5px] bg-primary" />
          Milpitas, CA
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35, ease: "easeOut" }}
          className="section-label !mb-5"
        >
          <span>01</span> Education
        </motion.div>

        <motion.ul
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: "easeOut" }}
          className="text-foreground mb-12 space-y-5"
        >
          <li>
            <h2 className="font-serif text-2xl md:text-3xl font-light leading-tight text-foreground">
              Santa Clara University <span className="text-primary italic">— MBA</span>
            </h2>
            <p className="font-sans text-sm text-muted-foreground mt-1">
              STEM MBA · Est. Aug 2027
            </p>
          </li>
          <li>
            <h2 className="font-serif text-2xl md:text-3xl font-light leading-tight text-foreground">
              UC Davis <span className="text-primary italic">— B.S. Biotechnology</span>
            </h2>
            <p className="font-sans text-sm text-muted-foreground mt-1">
              Microbiology Concentration · Cum Laude · 2021
            </p>
          </li>
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.8, ease: "easeOut" }}
          className="flex items-center gap-8"
        >
          <a
            href="#contact"
            className="font-mono text-[0.72rem] font-normal uppercase tracking-[0.1em] text-primary-foreground bg-primary px-7 py-3 border border-primary hover:bg-transparent hover:text-primary transition-colors duration-200"
          >
            Reach out
          </a>
          <a
            href="#about"
            className="font-mono text-[0.72rem] font-light uppercase tracking-[0.1em] text-muted-foreground hover:text-primary transition-colors duration-200"
          >
            Read more &darr;
          </a>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
        className="absolute bottom-10 left-6 md:left-12 lg:left-24 font-mono text-[0.62rem] font-light uppercase tracking-[0.12em] text-ink-faint flex items-center gap-3 hidden md:flex"
        style={scrollHintOpacity ? { opacity: scrollHintOpacity } : undefined}
      >
        Scroll
        <span className="inline-block w-[0.5px] h-10 bg-ink-faint animate-pulse" />
      </motion.div>
    </section>
  );
};

export default HeroSection;
