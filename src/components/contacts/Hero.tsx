import Link from "next/link";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div className="contact-hero-grid" />
      <div className="contact-hero-glow" />

      <div className="contact-hero-inner">
        <div className="contact-hero-copy">
          <span className="contact-eyebrow">
            <i /> INQUIRY HUB
          </span>

          <h1>
            Start your next
            <br />
            project <span>with us.</span>
          </h1>

          <p>
            Whether you're building a product, automating operations, or
            scaling digitally, our team is ready to help architect
            what's next.
          </p>

          <div className="contact-hero-actions">
            <Link href="#project-inquiry" className="contact-primary-link">
              Start a conversation <span>↗</span>
            </Link>

            <a href="mailto:opportunities@cynbit.in" className="contact-text-link">
              Write to us <span>↗</span>
            </a>
          </div>
        </div>

        <div className="contact-hero-visual">
          <div className="contact-visual-top">
            <span>PROJECT INTELLIGENCE</span>
            <span className="contact-live"><i /> AVAILABLE</span>
          </div>

          <div className="contact-visual-center">
            <div className="contact-orbit orbit-one" />
            <div className="contact-orbit orbit-two" />
            <div className="contact-orbit orbit-three" />

            <div className="contact-orbit-core">
              <span>CY</span>
              <small>ARCHITECT</small>
            </div>

            <span className="contact-orbit-node node-one">AI</span>
            <span className="contact-orbit-node node-two">DEV</span>
            <span className="contact-orbit-node node-three">UX</span>
          </div>

          <div className="contact-visual-bottom">
            <div>
              <span>01 / DISCOVERY</span>
              <strong>Understand the challenge.</strong>
            </div>
            <div>
              <span>02 / ARCHITECTURE</span>
              <strong>Design the right solution.</strong>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-hero-footer">
        <span>BUILT AROUND YOUR AMBITION</span>
        <span>JAIPUR · GLOBAL DELIVERY</span>
      </div>
    </section>
  );
}