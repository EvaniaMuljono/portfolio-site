import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import { Heart, Users, Leaf } from "lucide-react";
import giftWrappingImg from "@/assets/Gift Wrapping Volunteer.JPG";
import echoChurchImg from "@/assets/Echo Church Community.JPG";
import presentingImg from "@/assets/Presenting.PNG";

const items = [
  {
    icon: Heart,
    title: "People-Driven",
    description: "Impact starts with those around you. I look for problems close in, then trace them outward, because the best solutions are built on understanding the people they actually affect.",
    image: giftWrappingImg,
    imageStyle: { transform: "scale(1.35)", objectPosition: "0% 0%" },
  },
  {
    icon: Leaf,
    title: "Stewardship",
    description: "Stewardship means multiplying what you're given. Every relationship, dataset, and process is an opportunity to create something more useful for the people it was always meant to serve.",
    image: presentingImg,
    imageStyle: { transform: "scale(1.35)", filter: "brightness(1.25)", objectPosition: "center 75%" },
  },
  {
    icon: Users,
    title: "Community",
    description: "Markets are communities of real people. That's not a reminder I need under pressure, it's how I frame the work from the very start.",
    image: echoChurchImg,
    imageStyle: { objectPosition: "center 75%" },
  },
];

const LeadershipSection = () => {
  const [flippedIndex, setFlippedIndex] = useState<number | null>(null);

  const toggleFlip = (i: number) =>
    setFlippedIndex((prev) => (prev === i ? null : i));

  return (
    <section id="leadership" className="section-padding scroll-mt-16 relative z-[1]">
      <div className="content-max">
        <AnimatedSection>
          <div className="section-divider">
            <div className="section-label">
              <span>05</span> Values
            </div>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <div
                className="h-[260px] md:h-[290px] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
                style={{ perspective: "1000px" }}
                onClick={() => toggleFlip(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleFlip(i);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Flip ${item.title} card`}
              >
                <div
                  className="relative w-full h-full"
                  style={{
                    transformStyle: "preserve-3d",
                    transition: "transform 0.6s ease",
                    transform: flippedIndex === i ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front face */}
                  <div
                    className="absolute inset-0 bg-background border border-border p-7 shadow-md overflow-hidden"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <div className="p-3 bg-primary/10">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="font-serif text-xl font-normal italic text-foreground">
                        {item.title}
                      </h3>
                    </div>
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Back face */}
                  <div
                    className="absolute inset-0 overflow-hidden border border-border shadow-md"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      style={item.imageStyle}
                    />
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;
