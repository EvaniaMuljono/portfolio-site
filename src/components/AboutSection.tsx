import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import portrait from "@/assets/Portraitnew.png";

const Tail = () => (
  <>
    {/* Outer triangle (border color) */}
    <div className="absolute -left-[14px] top-[3px] w-0 h-0 border-t-[13px] border-t-transparent border-b-[13px] border-b-transparent border-r-[14px] border-r-border" />
    {/* Inner triangle (fill color) */}
    <div className="absolute -left-[12px] top-[4px] w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-r-[13px] border-r-[hsl(43_33%_93%)]" />
  </>
);

const TypingDots = () => (
  <div className="flex gap-1.5 items-center h-4">
    <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "0ms" }} />
    <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "150ms" }} />
    <span className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: "300ms" }} />
  </div>
);

const EvaniaB = ({ children, typing = false, delay = 0 }: { children?: React.ReactNode; typing?: boolean; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    className="relative bg-[hsl(43_33%_93%)] rounded-2xl rounded-tl-none px-5 py-3 shadow-sm border border-border"
  >
    <Tail />
    <AnimatePresence mode="wait">
      {typing ? (
        <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
          <TypingDots />
        </motion.div>
      ) : (
        <motion.div key="content" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  </motion.div>
);

const VisitorBubble = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    className="flex justify-end"
  >
    <div className="relative bg-primary text-primary-foreground rounded-2xl rounded-tr-none px-4 py-2.5 font-serif text-sm leading-relaxed shadow-sm mr-4">
      <div className="absolute -right-[13px] top-1 w-0 h-0 border-t-[12px] border-t-transparent border-b-[12px] border-b-transparent border-l-[13px] border-l-primary" />
      {children}
    </div>
  </motion.div>
);

const PromptButton = ({ onClick, children }: { onClick: () => void; children: React.ReactNode }) => (
  <motion.button
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    onClick={onClick}
    className="self-start mt-1 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-serif text-sm hover:bg-primary/20 transition-colors cursor-pointer"
  >
    {children}
  </motion.button>
);

const NavButton = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <motion.a
    href={href}
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className="px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-primary font-serif text-sm hover:bg-primary/20 transition-colors cursor-pointer"
  >
    {children}
  </motion.a>
);

interface AboutSectionProps {
  slideInComplete?: boolean;
}

const AboutSection = ({ slideInComplete }: AboutSectionProps) => {
  // Phase 1
  const [showB1, setShowB1] = useState(false);
  const [showBtn1, setShowBtn1] = useState(false);
  // Phase 2
  const [prompted1, setPrompted1] = useState(false);
  const [showTyping1, setShowTyping1] = useState(false);
  const [showB2, setShowB2] = useState(false);
  const [showB3, setShowB3] = useState(false);
  const [showBtn2, setShowBtn2] = useState(false);
  // Phase 3
  const [prompted2, setPrompted2] = useState(false);
  const [showTyping2, setShowTyping2] = useState(false);
  const [showB4, setShowB4] = useState(false);
  const [showB5, setShowB5] = useState(false);
  const [showB6, setShowB6] = useState(false);
  const [showNavButtons, setShowNavButtons] = useState(false);
  // Avatar bob
  const [bobAvatar, setBobAvatar] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const chatColRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px" });
  const shouldStart = slideInComplete !== undefined ? slideInComplete : inView;

  const scrollToLatest = () => {
    setTimeout(() => {
      if (chatColRef.current) {
        chatColRef.current.scrollTo({ top: chatColRef.current.scrollHeight, behavior: "smooth" });
      }
    }, 100);
  };

  // Phase 1: auto-stagger on load
  useEffect(() => {
    if (!shouldStart) return;
    setShowB1(true);
    const t1 = setTimeout(() => setShowBtn1(true), 800);
    return () => { clearTimeout(t1); };
  }, [shouldStart]);

  const handlePrompt1 = () => {
    setPrompted1(true); // hides button immediately
    setBobAvatar(true);
    setTimeout(() => setBobAvatar(false), 600);
    // Show typing inside bubble 2's container
    setTimeout(() => { setShowTyping1(true); scrollToLatest(); }, 400);
    // Swap typing to text
    setTimeout(() => { setShowTyping1(false); setShowB2(true); scrollToLatest(); }, 2300);
    setTimeout(() => { setShowB3(true); scrollToLatest(); }, 3100);
    setTimeout(() => { setShowBtn2(true); scrollToLatest(); }, 3900);
  };

  const handlePrompt2 = () => {
    setPrompted2(true); // hides button immediately
    setBobAvatar(true);
    setTimeout(() => setBobAvatar(false), 600);
    setTimeout(() => { setShowTyping2(true); scrollToLatest(); }, 400);
    setTimeout(() => { setShowTyping2(false); setShowB4(true); scrollToLatest(); }, 2300);
    setTimeout(() => { setShowB5(true); scrollToLatest(); }, 3100);
    setTimeout(() => { setShowB6(true); scrollToLatest(); }, 3900);
    setTimeout(() => { setShowNavButtons(true); scrollToLatest(); }, 4500);
  };

  return (
    <section ref={sectionRef} className="flex-1 px-6 md:px-10 lg:px-12 py-3 relative z-[1] flex flex-col">
      {/* Avatar — absolute to section so it never moves */}
      <div className="hidden md:flex flex-col items-center absolute left-10 lg:left-12 top-1/2 -translate-y-1/2 z-10">
        <motion.div
          animate={bobAvatar ? { y: [0, -8, 0, -4, 0] } : {}}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <img
            src={portrait}
            alt="Evania Muljono"
            className="w-28 h-28 rounded-full object-cover object-top border-4 border-primary shadow-lg"
          />
        </motion.div>
        <p className="mt-3 font-mono text-[0.6rem] font-light text-muted-foreground tracking-widest uppercase">
          Evania
        </p>
      </div>

      {/* Mobile avatar — normal flow */}
      <div className="flex md:hidden flex-col items-center mb-6">
        <img
          src={portrait}
          alt="Evania Muljono"
          className="w-24 h-24 rounded-full object-cover object-top border-4 border-primary shadow-lg"
        />
        <p className="mt-3 font-mono text-[0.6rem] font-light text-muted-foreground tracking-widest uppercase">
          Evania
        </p>
      </div>

      <div className="w-full flex-1 flex flex-col justify-center">
          {/* Chat column */}
          <div ref={chatColRef} className="flex flex-col gap-3 min-w-0 md:pl-36 pr-4 max-h-[85vh] overflow-y-auto scrollbar-hide">

            {/* Bubble 1 */}
            <AnimatePresence>
              {showB1 && (
                <EvaniaB key="b1">
                  <p className="font-serif text-lg text-foreground leading-relaxed">
                    Hi, I'm Evania Muljono but you can call me Eva!
                  </p>
                </EvaniaB>
              )}
            </AnimatePresence>

            {/* Button 1 */}
            <AnimatePresence>
              {showBtn1 && !prompted1 && (
                <PromptButton key="btn1" onClick={handlePrompt1}>
                  Hi Eva, what's your story? →
                </PromptButton>
              )}
            </AnimatePresence>

            {/* Visitor bubble 1 */}
            <AnimatePresence>
              {prompted1 && (
                <VisitorBubble key="visitor1">
                  Hi Eva, what's your story?
                </VisitorBubble>
              )}
            </AnimatePresence>

            {/* Bubble 2 — typing dots morph into text */}
            <AnimatePresence>
              {(showTyping1 || showB2) && (
                <EvaniaB key="b2" typing={showTyping1 && !showB2}>
                  <p className="font-serif text-lg text-foreground leading-relaxed">
                    I started in biotech. That training taught me to test before I assume, plan before I build, and let the data lead. I bring that discipline into every project.
                  </p>
                </EvaniaB>
              )}
            </AnimatePresence>

            {/* Bubble 3 */}
            <AnimatePresence>
              {showB3 && (
                <EvaniaB key="b3">
                  <p className="font-serif text-lg text-foreground leading-relaxed">
                    Over 3 years at a biotech company, I moved from production into R&D, where I led cross-functional programs like FDA 510(k) submissions and CLIA validations. I know how to keep regulated, high-stakes projects on track.
                  </p>
                </EvaniaB>
              )}
            </AnimatePresence>

            {/* Button 2 */}
            <AnimatePresence>
              {showBtn2 && !prompted2 && (
                <PromptButton key="btn2" onClick={handlePrompt2}>
                  What are you pursuing now? →
                </PromptButton>
              )}
            </AnimatePresence>

            {/* Visitor bubble 2 */}
            <AnimatePresence>
              {prompted2 && (
                <VisitorBubble key="visitor2">
                  What are you pursuing now?
                </VisitorBubble>
              )}
            </AnimatePresence>

            {/* Bubble 4 — typing dots morph into text */}
            <AnimatePresence>
              {(showTyping2 || showB4) && (
                <EvaniaB key="b4" typing={showTyping2 && !showB4}>
                  <p className="font-serif text-lg text-foreground leading-relaxed">
                    Now I'm building the strategic and analytical toolkit to drive commercial decisions in biotech and pharma.
                  </p>
                </EvaniaB>
              )}
            </AnimatePresence>

            {/* Bubble 5 */}
            <AnimatePresence>
              {showB5 && (
                <EvaniaB key="b5">
                  <p className="font-serif text-lg text-foreground leading-relaxed">
                    I don't just recommend solutions. I figure out what it takes to actually execute them, from competitive analysis and financial modeling to cross-functional coordination.
                  </p>
                </EvaniaB>
              )}
            </AnimatePresence>

            {/* Bubble 6 */}
            <AnimatePresence>
              {showB6 && (
                <EvaniaB key="b6">
                  <p className="font-serif text-lg text-foreground leading-relaxed">
                    That's what a scientist in business school brings to the table.
                  </p>
                </EvaniaB>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            <AnimatePresence>
              {showNavButtons && (
                <motion.div
                  key="nav-buttons"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  className="flex flex-wrap gap-3 mt-2"
                >
                  <NavButton href="#projects">What projects have you worked on? →</NavButton>
                  <NavButton href="#research">What research have you done? →</NavButton>
                  <NavButton href="#currently">What have you been up to? →</NavButton>
                  <NavButton href="#contact">Where can I contact you? →</NavButton>
                </motion.div>
              )}
            </AnimatePresence>

            <div />
          </div>
      </div>
    </section>
  );
};

export default AboutSection;
