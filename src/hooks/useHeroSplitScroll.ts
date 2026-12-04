import { useRef } from "react";
import { useScroll, useTransform, MotionValue } from "framer-motion";

export interface HeroSplitValues {
  containerRef: React.RefObject<HTMLDivElement>;
  heroWidth: MotionValue<string>;
  aboutWidth: MotionValue<string>;
  scrollProgress: MotionValue<number>;
  scrollHintOpacity: MotionValue<number>;
}

export function useHeroSplitScroll(): HeroSplitValues {
  const containerRef = useRef<HTMLDivElement>(null!);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Split animation completes by progress 0.83 (first ~100vh of scroll).
  // Progress 0.83–1.0 holds at 50:50 as a brief pause before unpinning to Work.
  const heroWidth = useTransform(scrollYProgress, [0, 0.83], ["100%", "50%"]);
  const aboutWidth = useTransform(scrollYProgress, [0, 0.83], ["0%", "50%"]);
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return { containerRef, heroWidth, aboutWidth, scrollProgress: scrollYProgress, scrollHintOpacity };
}
