export default function CareersSection() {
  return (
    <section className="careers-section" id="careers">
      <div className="careers-decoration careers-decoration-one" />
      <div className="careers-decoration careers-decoration-two" />

      <div className="careers-container">
        <div className="careers-copy">
          <span className="careers-eyebrow">
            <span /> YOUR NEXT CHAPTER STARTS HERE
          </span>

          <h2>
            Don't just follow
            <br />
            the future. <span>Build it.</span>
          </h2>

          <p>
            We're looking for curious minds, ambitious builders
            and people who believe meaningful technology starts
            with meaningful thinking.
          </p>

          <div className="careers-actions">
            <a
              href="/career"
              className="careers-primary-btn"
            >
              Explore opportunities <span>↗</span>
            </a>

            <a href="#our-team" className="careers-secondary-btn">
              Meet the team
            </a>
          </div>
        </div>

        <div className="careers-visual">
          <div className="careers-visual-top">
            <span>THE CYNBIT COMMUNITY</span>
            <span className="careers-status">
              <i /> OPEN TO TALENT
            </span>
          </div>

          <div className="careers-visual-center">
            <div className="careers-ring ring-one" />
            <div className="careers-ring ring-two" />
            <div className="careers-ring ring-three" />

            <div className="careers-center-core">
              <span>C</span>
            </div>

            <span className="careers-node careers-node-one">DEV</span>
            <span className="careers-node careers-node-two">AI</span>
            <span className="careers-node careers-node-three">DESIGN</span>
            <span className="careers-node careers-node-four">IDEAS</span>
          </div>

          <div className="careers-visual-bottom">
            <span>BUILD WITH PURPOSE.</span>
            <span>GROW WITH PEOPLE.</span>
          </div>
        </div>
      </div>
    </section>
  );
}