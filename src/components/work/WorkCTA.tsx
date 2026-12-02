
import Link from "next/link";

export default function WorkCTA() {
  return (
    <section className="work-cta">
      <div className="work-cta-grid" />
      <div className="work-cta-glow" />

      <div className="work-cta-container">
        <div className="work-cta-top">
          <div className="work-cta-eyebrow">
            <span />
            HAVE A CHALLENGE FOR US?
          </div>

          <span className="work-cta-index">
            LET'S BUILD / 001
          </span>
        </div>

        <div className="work-cta-content">
          <div className="work-cta-heading">
            <h2>
              Ready to write
              <br />
              <span>success stories?</span>
            </h2>

            <p>
              Our architects are ready to design the solution
              that moves your business forward. Let's turn your
              next challenge into something meaningful.
            </p>

            <div className="work-cta-actions">
              <Link
                href="/contact"
                className="work-cta-primary"
              >
                Consult our experts
                <span>↗</span>
              </Link>

              <Link
                href="/services"
                className="work-cta-secondary"
              >
                Explore our services
              </Link>
            </div>
          </div>

          <div className="work-cta-visual">
            <div className="work-cta-orbit work-cta-orbit-one" />
            <div className="work-cta-orbit work-cta-orbit-two" />
            <div className="work-cta-orbit work-cta-orbit-three" />

            <div className="work-cta-core">
              <span>C</span>
            </div>

            <div className="work-cta-visual-label">
              <span />
              YOUR NEXT CHAPTER STARTS HERE
            </div>
          </div>
        </div>

        <div className="work-cta-bottom">
          <span>IDEAS INTO EXECUTION</span>
          <span className="work-cta-bottom-line" />
          <span>LET'S CREATE IMPACT ↗</span>
        </div>
      </div>
    </section>
  );
}
