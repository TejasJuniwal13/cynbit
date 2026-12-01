import Link from "next/link";

export default function ContactCTA() {
  return (
    <section className="contact-closing">
      <div className="contact-closing-grid" />

      <div className="contact-closing-inner">
        <span className="contact-section-label">THE NEXT STEP STARTS HERE</span>

        <h2>
          Ready to build
          <br />
          <span>what's next?</span>
        </h2>

        <p>
          Bring us your challenge, your idea, or your ambition.
          Let's turn it into something meaningful.
        </p>

        <div className="contact-closing-actions">
          <Link href="/services" className="contact-primary-link">
            Explore our services <span>↗</span>
          </Link>

          <Link href="/about" className="contact-closing-secondary">
            Discover Cynbit
          </Link>
        </div>
      </div>

      <div className="contact-closing-mark">C.</div>
    </section>
  );
}