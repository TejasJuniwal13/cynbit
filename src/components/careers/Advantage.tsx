
const advantages = [
  {
    number: "01",
    icon: "↗",
    title: "Continuous learning",
    description:
      "Growth doesn't stop at onboarding. We encourage technical exploration, certifications, conferences and the habit of learning beyond your immediate role.",
    detail: "LEARN. EXPLORE. EVOLVE.",
  },
  {
    number: "02",
    icon: "⌘",
    title: "Radical flexibility",
    description:
      "Do your best work where you're most focused. Our remote-first approach combines independent work with intentional collaboration and team syncs.",
    detail: "FOCUS ON YOUR TERMS.",
  },
  {
    number: "03",
    icon: "✳",
    title: "Meaningful ownership",
    description:
      "We value people who think beyond assigned tasks. Contribute ideas, influence decisions and take ownership of work that makes a real difference.",
    detail: "YOUR IDEAS MATTER.",
  },
];

export default function AdvantageSection() {
  return (
    <section className="advantage-section" id="culture">
      <div className="careers-container">
        <div className="careers-section-heading">
          <div>
            <div className="careers-eyebrow">
              <span />
              THE CYNBIT ADVANTAGE
            </div>

            <h2>
              Good work happens
              <br />
              when people <span>grow.</span>
            </h2>
          </div>

          <p>
            We want people to do more than fit into a role. We want them
            to develop their strengths, challenge ideas and build things
            they can be proud of.
          </p>
        </div>

        <div className="advantage-grid">
          {advantages.map((item) => (
            <article className="advantage-card" key={item.number}>
              <div className="advantage-card-top">
                <span className="advantage-icon">{item.icon}</span>
                <span className="advantage-number">{item.number}</span>
              </div>

              <h3>{item.title}</h3>
              <p>{item.description}</p>

              <div className="advantage-card-bottom">
                <span>{item.detail}</span>
                <span className="advantage-arrow">↗</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
