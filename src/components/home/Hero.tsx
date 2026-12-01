import Link from "next/link";

function OrbitVisual() {
  return (
    <div className="hero-visual" aria-label="Abstract interconnected technology network">
      <div className="visual-grid" />

      <div className="visual-glow visual-glow-one" />
      <div className="visual-glow visual-glow-two" />

      <div className="orbit orbit-one">
        <span className="orbit-dot" />
      </div>

      <div className="orbit orbit-two">
        <span className="orbit-dot orbit-dot-two" />
      </div>

      <div className="orbit orbit-three">
        <span className="orbit-dot orbit-dot-three" />
      </div>

      <div className="visual-center">
        <div className="center-icon">
          <span className="center-icon-inner">C</span>
        </div>
        <span className="center-label">ENGINEERED TO EVOLVE</span>
      </div>

      <div className="floating-node node-ai">
        <span className="node-symbol">✳</span>
        <div>
          <strong>AI Systems</strong>
          <small>Intelligence layer</small>
        </div>
      </div>

      <div className="floating-node node-cloud">
        <span className="node-symbol">⌘</span>
        <div>
          <strong>Cloud</strong>
          <small>Built to scale</small>
        </div>
      </div>

      <div className="floating-node node-code">
        <span className="node-symbol">{"</>"}</span>
        <div>
          <strong>Engineering</strong>
          <small>Made for impact</small>
        </div>
      </div>

      <div className="visual-coordinate">
        <span>CNBT / 001</span>
        <span>BUILDING WHAT'S NEXT</span>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-background-glow" />

      <div className="container hero-layout">
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow">
            <span className="status-dot" />
            TECHNOLOGY. INTELLIGENCE. IMPACT.
          </div>

          <h1>
            Technology that
            <br />
            moves business
            <br />
            <span>forward.</span>
          </h1>

          <p className="hero-description">
            We build intelligent software, AI-powered systems and digital
            experiences that help ambitious businesses solve real problems
            and scale with confidence.
          </p>

          <div className="hero-actions">
            <Link href="/contact" className="button button-primary">
              Start a project <span>↗</span>
            </Link>

            <Link href="/work" className="button button-outline">
              Explore our work <span>→</span>
            </Link>
          </div>

          <div className="hero-footnote">
            <span className="hero-footnote-line" />
            <span>FROM COMPLEX CHALLENGES TO REAL-WORLD SOLUTIONS</span>
          </div>
        </div>

        <div className="hero-art">
          <OrbitVisual />
        </div>
      </div>

      <div className="hero-bottom container">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-indicator">↓</span>
        <span className="hero-bottom-right">INDEPENDENT THINKING. SERIOUS ENGINEERING.</span>
      </div>
    </section>
  );
}