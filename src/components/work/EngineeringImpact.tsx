
const principles = [
  {
    number: "01",
    value: "Reliability",
    label: "BUILT FOR CONTINUITY",
    description:
      "We prioritize dependable systems designed to support business-critical operations.",
  },
  {
    number: "02",
    value: "Scalability",
    label: "READY FOR GROWTH",
    description:
      "We architect digital foundations that can evolve alongside changing business needs.",
  },
  {
    number: "03",
    value: "Agility",
    label: "ITERATE WITH PURPOSE",
    description:
      "We work in focused cycles, adapting quickly while keeping delivery aligned with your goals.",
  },
  {
    number: "04",
    value: "Precision",
    label: "DETAILS THAT MATTER",
    description:
      "We bring thoughtful engineering and attention to detail to every stage of development.",
  },
];

export default function EngineeringImpact() {
  return (
    <section className="engineering-impact">
      <div className="engineering-impact-grid" />
      <div className="engineering-impact-glow" />

      <div className="engineering-impact-container">
        <div className="engineering-impact-top">
          <div className="engineering-impact-eyebrow">
            <span />
            OUR ENGINEERING PHILOSOPHY
          </div>

          <span className="engineering-impact-index">
            CYNBIT / 2026
          </span>
        </div>

        <div className="engineering-impact-main">
          <div className="engineering-impact-intro">
            <h2>
              Engineering
              <br />
              <span>global success.</span>
            </h2>

            <p>
              Our methodology isn't just about code; it's about
              business resilience. We integrate with your vision
              to build digital ecosystems that are designed to
              evolve, perform, and outlast trends.
            </p>
          </div>

          <div className="engineering-impact-visual">
            <div className="impact-visual-ring impact-ring-one" />
            <div className="impact-visual-ring impact-ring-two" />
            <div className="impact-visual-ring impact-ring-three" />

            <div className="impact-visual-center">
              <span>C</span>
              <small>ENGINEERED</small>
            </div>

            <div className="impact-visual-caption">
              <span className="impact-caption-dot" />
              BUILT AROUND YOUR VISION
            </div>
          </div>
        </div>

        <div className="engineering-principles">
          {principles.map((principle) => (
            <article
              className="engineering-principle"
              key={principle.number}
            >
              <div className="engineering-principle-top">
                <span>{principle.number}</span>
                <span className="engineering-principle-arrow">↗</span>
              </div>

              <span className="engineering-principle-label">
                {principle.label}
              </span>

              <h3>{principle.value}</h3>

              <p>{principle.description}</p>
            </article>
          ))}
        </div>

        <div className="engineering-impact-bottom">
          <span>THOUGHTFUL BY DESIGN</span>
          <span className="engineering-impact-bottom-line" />
          <span>ENGINEERED FOR WHAT'S NEXT ↗</span>
        </div>
      </div>
    </section>
  );
}
