
const principles = [
  {
    number: "01",
    title: "Documentation-first",
    description:
      "Clear thinking deserves clear documentation. We write down decisions, context and technical direction so everyone can move with confidence.",
    tag: "CLARITY OVER NOISE",
  },
  {
    number: "02",
    title: "Asynchronous collaboration",
    description:
      "We respect focused work. Communication is intentional, updates are accessible and meetings are reserved for conversations that need them.",
    tag: "RESPECT THE FLOW",
  },
  {
    number: "03",
    title: "Collaborative reviews",
    description:
      "Reviews are opportunities to improve the work together. We exchange constructive feedback and focus on the strongest possible outcome.",
    tag: "BETTER, TOGETHER",
  },
  {
    number: "04",
    title: "Iterative execution",
    description:
      "We break ambitious goals into meaningful progress. Ship, learn and improve while keeping long-term quality in view.",
    tag: "PROGRESS WITH PURPOSE",
  },
];

export default function WorkMethodology() {
  return (
    <section className="methodology-section">
      <div className="careers-container">
        <div className="methodology-heading">
          <div>
            <div className="careers-eyebrow careers-eyebrow-light">
              <span />
              THE METHODOLOGY
            </div>

            <h2>
              A better way
              <br />
              to <span>build together.</span>
            </h2>
          </div>

          <p>
            Less corporate noise. More meaningful execution. Our working
            principles help us protect focus, communicate clearly and
            deliver work we're proud of.
          </p>
        </div>

        <div className="methodology-list">
          {principles.map((item) => (
            <article className="methodology-item" key={item.number}>
              <div className="methodology-number">{item.number}</div>

              <div className="methodology-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="methodology-tag">{item.tag}</div>

              <span className="methodology-arrow">↗</span>
            </article>
          ))}
        </div>

        <div className="methodology-footer">
          <span>THINK CLEARLY.</span>
          <span>BUILD INTENTIONALLY.</span>
          <span>KEEP MOVING FORWARD.</span>
        </div>
      </div>
    </section>
  );
}
