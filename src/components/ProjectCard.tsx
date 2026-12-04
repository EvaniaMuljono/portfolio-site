import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ChevronDown, FileText } from "lucide-react";

interface ProjectCardProps {
  title: React.ReactNode;
  date?: string;
  tags: string[];
  href: string;
  coverImage?: string;
  coverPosition?: string;
  previewLabel: string;
  previewTitle?: string;
  previewMeta?: string;
  details: { label: string; text: React.ReactNode }[];
}

const ProjectCard = ({
  title,
  date,
  tags,
  href,
  coverImage,
  coverPosition = "top",
  previewLabel,
  previewTitle,
  previewMeta,
  details,
}: ProjectCardProps) => {
  const [open, setOpen] = useState(false);
  const toggle = () => setOpen((v) => !v);
  const stop = (e: React.MouseEvent) => e.stopPropagation();

  return (
    <div
      role="button"
      tabIndex={0}
      aria-expanded={open}
      onClick={toggle}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      }}
      className="bg-background border border-border overflow-hidden shadow-md hover:shadow-xl hover:border-primary/30 transition-all duration-300 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-primary/40"
    >
      {/* Zone 1: Header */}
      <div className="px-8 pt-7 md:px-10 md:pt-9">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-xl font-normal text-foreground leading-snug group-hover:text-primary transition-colors">
            {title}
          </h3>
          <div className="flex items-start gap-3 shrink-0 pt-1">
            {date && (
              <p className="font-sans text-sm text-muted-foreground">
                {date}
              </p>
            )}
            <motion.span
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="text-primary"
              aria-hidden
            >
              <ChevronDown className="w-5 h-5" />
            </motion.span>
          </div>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-sans text-[11px] font-medium px-3 py-1 bg-muted/60 rounded-full text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Zone 2: Deck Preview Band — PDF link, stops propagation so it doesn't toggle */}
      <div className="mx-6 md:mx-8 mt-5">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={stop}
          className="group/band block bg-muted/40 rounded-xl overflow-hidden hover:bg-muted/60 transition-colors duration-300"
          aria-label="Open PDF"
        >
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 sm:p-5">
            {coverImage && (
              <div className="relative w-full sm:w-[170px] h-[140px] sm:h-[110px] rounded-lg overflow-hidden border border-border shrink-0">
                <img
                  src={coverImage}
                  alt="Preview"
                  className="w-full h-full object-cover transition-opacity duration-300 group-hover/band:opacity-70"
                  style={{ objectPosition: coverPosition }}
                  loading="lazy"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/band:opacity-100 transition-opacity duration-300 bg-black/20 rounded-lg">
                  <FileText className="w-6 h-6 text-white drop-shadow-md" />
                </div>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="label-caps text-primary mb-1">{previewLabel}</p>
              {previewTitle && (
                <p className="font-serif text-base text-foreground leading-snug">
                  {previewTitle}
                </p>
              )}
              {previewMeta && (
                <p className="font-sans text-xs text-muted-foreground mt-1">
                  {previewMeta}
                </p>
              )}
            </div>
            <span className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary/25 bg-primary/5 text-primary font-sans text-xs font-semibold tracking-wide transition-all duration-200 group-hover/band:bg-primary/10 group-hover/band:border-primary/35">
              Open
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/band:translate-x-0.5" />
            </span>
          </div>
        </a>
      </div>

      {/* Zone 3: Collapsible 2×2 Detail Grid */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="details"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mx-6 md:mx-8 mt-5 mb-7 md:mb-9">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border rounded-xl overflow-hidden">
                {details.map((detail) => (
                  <div
                    key={detail.label}
                    className="bg-[hsl(var(--background))] p-4 md:p-5"
                  >
                    <p className="label-caps text-primary mb-2">{detail.label}</p>
                    <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                      {detail.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom padding when collapsed */}
      {!open && <div className="mb-5" />}
    </div>
  );
};

export default ProjectCard;
