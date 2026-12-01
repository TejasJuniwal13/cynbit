
import Link from "next/link";

export default function CareersHero() {
  return (
    <section className="careers-hero">
      <div className="careers-hero-grid" />
      <div className="careers-hero-glow" />

      <div className="careers-container careers-hero-inner">
        <div className="careers-hero-copy">
          <div className="careers-eyebrow careers-eyebrow-light">
            <span />
            CYNBIT / CAREERS
          </div>

          <h1>
            Don't just find a job.
            <br />
            <span>Find your impact.</span>
          </h1>

          <p className="careers-hero-subtitle">
            Build the technology that moves businesses forward.
          </p>

          <p className="careers-hero-description">
            At Cynbit, we bring together curious minds, ambitious builders
            and thoughtful problem-solvers to create meaningful technology.
            Bring your ideas, challenge assumptions and grow with us.
          </p>

          <div className="careers-hero-actions">
            <Link href="#openings" className="careers-button careers-button-mint">
              Explore opportunities <span>↘</span>
            </Link>

            <Link href="#culture" className="careers-text-link">
              Discover our culture <span>↗</span>
            </Link>
          </div>

          <div className="careers-hero-stats">
            <div>
              <strong>20</strong>
              <span>Listed openings*</span>
            </div>
            <div>
              <strong>02</strong>
              <span>Work locations</span>
            </div>
            <div>
              <strong>∞</strong>
              <span>Room to grow</span>
            </div>
          </div>

          <small className="careers-hero-note">
            *Based on the roles provided for this careers page. Confirm
            vacancies before publishing.
          </small>
        </div>

        <div className="careers-hero-visual" aria-hidden="true">
          <div className="career-visual-orbit career-visual-orbit-one" />
          <div className="career-visual-orbit career-visual-orbit-two" />
          <div className="career-visual-orbit career-visual-orbit-three" />

          <div className="career-visual-core">
            <span className="career-core-symbol">✳</span>
            <span className="career-core-label">IDEAS INTO IMPACT</span>
          </div>

          <div className="career-visual-tag career-tag-top">
            <span className="career-tag-dot" />
            THINK BOLDLY
          </div>

          <div className="career-visual-tag career-tag-bottom">
            BUILD TOGETHER <span>↗</span>
          </div>

          <div className="career-visual-line career-line-one" />
          <div className="career-visual-line career-line-two" />
        </div>
      </div>

      <div className="careers-hero-bottom">
        <span>BUILT ON CURIOSITY</span>
        <span>DRIVEN BY POSSIBILITY</span>
        <span>DESIGNED FOR IMPACT</span>
      </div>
    </section>
  );
}
