
export default function OpenApplication() {
  const subject = encodeURIComponent("Open Application — Cynbit Careers");

  const body = encodeURIComponent(
    "Hello Cynbit Team,\n\nI would love to explore opportunities at Cynbit.\n\nName:\nArea of interest:\nPortfolio / LinkedIn:\nResume link:\n\nA little about me:\n\nThank you."
  );

  const mailtoLink =
    `mailto:opportunities@cynbit.in?subject=${subject}&body=${body}`;

  return (
    <section className="open-application-section">
      <div className="careers-container">
        <div className="open-application-card">
          <div className="open-application-content">
            <div className="careers-eyebrow">
              <span />
              OPEN APPLICATION
            </div>

            <h2>
              Your role might
              <br />
              <span>not exist yet.</span>
            </h2>

            <p>
              We believe great people can create opportunities of their
              own. If you have a perspective, skill or idea that could
              contribute to Cynbit, we'd love to hear from you.
            </p>

            <a href={mailtoLink} className="careers-button careers-button-dark">
              Share your portfolio <span>↗</span>
            </a>
          </div>

          <div className="open-application-visual" aria-hidden="true">
            <div className="application-ring application-ring-one" />
            <div className="application-ring application-ring-two" />
            <div className="application-ring application-ring-three" />

            <div className="application-center">
              <span>✳</span>
              <small>MAKE YOUR MARK</small>
            </div>

            <span className="application-floating application-floating-one">
              IDEAS
            </span>
            <span className="application-floating application-floating-two">
              INITIATIVE
            </span>
            <span className="application-floating application-floating-three">
              POSSIBILITY
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
