
import Link from "next/link";

export default function CareersCTA() {
  return (
    <section className="careers-closing">
      <div className="careers-closing-grid" />

      <div className="careers-container careers-closing-inner">
        <div className="careers-eyebrow careers-eyebrow-light">
          <span />
          THE NEXT CHAPTER
        </div>

        <h2>
          Great things
          <br />
          are <span>built together.</span>
        </h2>

        <p>
          Bring your curiosity, your ambition and your ideas.
          Let's create something meaningful.
        </p>

        <div className="careers-closing-actions">
          <Link
            href="#openings"
            className="careers-button careers-button-mint"
          >
            Find your opportunity <span>↗</span>
          </Link>

          <a
            href="mailto:opportunities@cynbit.in"
            className="careers-closing-link"
          >
            Talk to our team <span>↗</span>
          </a>
        </div>

        <div className="careers-closing-decoration">✳</div>
      </div>
    </section>
  );
}
