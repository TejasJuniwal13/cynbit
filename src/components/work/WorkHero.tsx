
import Link from "next/link";

export default function WorkHero() {
  return (
    <section className="work-hero">
      <div className="work-hero-grid" />
      <div className="work-hero-glow" />

      <div className="work-hero-inner">
        <div className="work-hero-content">
          <div className="work-hero-eyebrow">
            <span className="work-hero-eyebrow-line" />
            <span>OUR WORK</span>
            <span className="work-hero-eyebrow-divider">/</span>
            <span className="work-hero-eyebrow-muted">
              SUCCESS BLUEPRINTS
            </span>
          </div>

          <h1>
            From Challenge
            <br />
            to <span>Scalable</span>
            <br />
            Solutions.
          </h1>

          <p className="work-hero-description">
            Explore our library of technical precision and
            human-centric design. Real impact, delivered
            through intelligent engineering and digital
            innovation.
          </p>

          <div className="work-hero-actions">
            <Link href="#case-studies" className="work-hero-primary">
              Explore our work
              <span>↗</span>
            </Link>

            <Link href="/contact" className="work-hero-secondary">
              Start a project
            </Link>
          </div>

          <div className="work-hero-bottom">
            <div className="work-hero-index">
              <span>01</span>
              <span className="work-hero-index-line" />
              <span>ENGINEERING OUTCOMES</span>
            </div>

            <span className="work-hero-scroll">
              SCROLL TO EXPLORE ↓
            </span>
          </div>
        </div>

        <div className="work-visual">
          <div className="work-visual-orbit work-visual-orbit-one" />
          <div className="work-visual-orbit work-visual-orbit-two" />
          <div className="work-visual-orbit work-visual-orbit-three" />

          <div className="work-visual-core">
            <div className="work-core-inner">
              <span className="work-core-symbol">C</span>
              <span className="work-core-label">CYNBIT ENGINEERING</span>
            </div>
          </div>

          <div className="work-visual-node work-node-one">
            <span className="work-node-dot" />
            <span>ARCHITECTURE</span>
          </div>

          <div className="work-visual-node work-node-two">
            <span className="work-node-dot" />
            <span>INTELLIGENCE</span>
          </div>

          <div className="work-visual-node work-node-three">
            <span className="work-node-dot" />
            <span>SCALABILITY</span>
          </div>

          <div className="work-visual-data">
            <span>BUILDING WHAT'S NEXT</span>
            <span className="work-data-line" />
            <span>ENGINEERED TO SCALE ↗</span>
          </div>
        </div>
      </div>

      <div className="work-hero-footer-line" />
    </section>
  );
}
