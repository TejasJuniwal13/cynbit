
"use client";

import { useState, type FormEvent } from "react";

type ApplicationModalProps = {
  jobTitle: string;
  onClose: () => void;
};

export default function ApplicationModal({
  jobTitle,
  onClose,
}: ApplicationModalProps) {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "");
    const linkedin = String(form.get("linkedin") || "");
    const portfolio = String(form.get("portfolio") || "");
    const resume = String(form.get("resume") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(`Application — ${jobTitle}`);

    const body = encodeURIComponent(
      `Position: ${jobTitle}\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone}\n` +
      `LinkedIn: ${linkedin}\n` +
      `Portfolio/GitHub: ${portfolio}\n` +
      `Resume Link: ${resume}\n\n` +
      `Why would you like to join Cynbit?\n${message}`
    );

    window.location.href =
      `mailto:opportunities@cynbit.in?subject=${subject}&body=${body}`;

    setSubmitting(false);
  }

  return (
    <div className="application-overlay" onMouseDown={onClose}>
      <div
        className="application-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="application-close"
          onClick={onClose}
          aria-label="Close application form"
        >
          ×
        </button>

        <div className="application-modal-heading">
          <span>JOIN THE CYNBIT TEAM</span>
          <h2 id="application-title">Apply for this role.</h2>
          <p>
            Tell us a little about yourself. We're looking forward to
            learning what you can bring to the team.
          </p>
        </div>

        <div className="application-role">
          <small>APPLYING FOR</small>
          <strong>{jobTitle}</strong>
        </div>

        <form className="application-form" onSubmit={handleSubmit}>
          <div className="application-fields-grid">
            <div className="application-field">
              <label htmlFor="application-name">Full Name *</label>
              <input
                id="application-name"
                name="name"
                placeholder="Your full name"
                required
              />
            </div>

            <div className="application-field">
              <label htmlFor="application-email">Email Address *</label>
              <input
                id="application-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
              />
            </div>

            <div className="application-field">
              <label htmlFor="application-phone">Phone Number</label>
              <input
                id="application-phone"
                name="phone"
                type="tel"
                placeholder="+91"
              />
            </div>

            <div className="application-field">
              <label htmlFor="application-linkedin">LinkedIn Profile</label>
              <input
                id="application-linkedin"
                name="linkedin"
                type="url"
                placeholder="https://linkedin.com/in/..."
              />
            </div>
          </div>

          <div className="application-field">
            <label htmlFor="application-portfolio">
              Portfolio / GitHub URL
            </label>
            <input
              id="application-portfolio"
              name="portfolio"
              type="url"
              placeholder="https://github.com/..."
            />
          </div>

          <div className="application-field">
            <label htmlFor="application-resume">Resume Link *</label>
            <input
              id="application-resume"
              name="resume"
              type="url"
              placeholder="Google Drive or other accessible resume link"
              required
            />
          </div>

          <div className="application-field">
            <label htmlFor="application-message">
              Why do you want to join Cynbit?
            </label>
            <textarea
              id="application-message"
              name="message"
              rows={4}
              placeholder="Tell us about your experience, interests and what you could contribute..."
            />
          </div>

          <button
            type="submit"
            className="application-submit"
            disabled={submitting}
          >
            Submit application <span>↗</span>
          </button>

          <small className="application-form-note">
            Your email application will open in your default email app.
          </small>
        </form>
      </div>
    </div>
  );
}
