import AnimatedSection from "./AnimatedSection";

const FooterSection = () => (
  <footer id="contact" className="scroll-mt-16">
    <section className="section-padding text-center">
      <div className="content-max">
        <AnimatedSection>
          <div className="section-label justify-center mb-8">
            <span>08</span> Get in touch
          </div>
          <p className="font-serif text-4xl md:text-5xl font-normal italic text-foreground mb-4">
            Let's talk.
          </p>
          <p className="font-sans text-[0.92rem] text-muted-foreground mb-12 leading-relaxed max-w-lg mx-auto">
            Open to internship opportunities in biotech strategy, corporate development,
            clinical operations, and commercial roles.
            <br />
            Based in the Bay Area.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=evania.muljono8@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-[0.72rem] font-normal uppercase tracking-[0.1em] text-primary-foreground bg-primary px-8 py-3 border border-primary hover:bg-transparent hover:text-primary transition-colors duration-200"
            >
              Email
            </a>
            <a
              href="https://www.linkedin.com/in/evania-muljono"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block font-mono text-[0.72rem] font-normal uppercase tracking-[0.1em] text-primary-foreground bg-primary px-8 py-3 border border-primary hover:bg-transparent hover:text-primary transition-colors duration-200"
            >
              LinkedIn
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>

    <div className="border-t border-border px-6 md:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-2" style={{ borderTopWidth: '0.5px' }}>
      <p className="font-mono text-[0.6rem] font-light tracking-[0.08em] text-ink-faint">
        &copy; {new Date().getFullYear()} Evania Muljono
      </p>
      <p className="font-mono text-[0.6rem] font-light tracking-[0.08em] text-ink-faint">
        SCU Leavey School of Business &middot; MBA '27
      </p>
    </div>
  </footer>
);

export default FooterSection;
