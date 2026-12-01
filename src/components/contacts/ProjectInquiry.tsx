import InquiryForm from "./Form";

export default function ProjectInquiry() {
  return (
    <section className="project-inquiry" id="project-inquiry">
      <div className="project-inquiry-heading">
        <span className="contact-section-label">01 / PROJECT ENQUIRY</span>

        <h2>
          The right solution
          <br />
          starts with <span>a conversation.</span>
        </h2>

        <p>
          Tell us what you're building. Share a little about your
          requirements and we'll get back to you with the right next step.
        </p>

        <div className="inquiry-assurance">
          <div className="assurance-item">
            <span>↗</span>
            <div>
              <strong>Direct communication</strong>
              <small>Connect with our team</small>
            </div>
          </div>

          <div className="assurance-item">
            <span>◷</span>
            <div>
              <strong>Timely response</strong>
              <small>Typically within 24 hours</small>
            </div>
          </div>

          <div className="assurance-item">
            <span>◇</span>
            <div>
              <strong>Tailored approach</strong>
              <small>Built around your requirements</small>
            </div>
          </div>
        </div>
      </div>

      <InquiryForm />
    </section>
  );
}