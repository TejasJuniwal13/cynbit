"use client";

import { useState, type FormEvent } from "react";

export default function InquiryForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const company = String(form.get("company") || "");
    const industry = String(form.get("industry") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(`Project inquiry — ${name}`);

    const body = encodeURIComponent(
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Company: ${company || "Not provided"}\n` +
      `Industry: ${industry || "Not provided"}\n\n` +
      `Project details:\n${message}`
    );

    window.location.href =
      `mailto:opportunities@cynbit.in?subject=${subject}&body=${body}`;

    setSubmitted(true);
  }

  return (
    <div className="inquiry-form-card">
      <div className="inquiry-form-heading">
        <div>
          <span>LET'S TALK BUSINESS</span>
          <h3>Tell us about your project.</h3>
        </div>

        <span className="inquiry-form-number">01 — 05</span>
      </div>

      {submitted ? (
        <div className="inquiry-success">
          <div className="inquiry-success-icon">✓</div>
          <h3>Your email is ready.</h3>
          <p>
            Complete sending your inquiry in your email application.
            We look forward to hearing from you.
          </p>
          <button type="button" onClick={() => setSubmitted(false)}>
            Back to form
          </button>
        </div>
      ) : (
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <div className="inquiry-form-row">
            <div className="inquiry-field">
              <label htmlFor="inquiry-name">Full name *</label>
              <input
                id="inquiry-name"
                name="name"
                placeholder="e.g. Alex Rivera"
                required
              />
            </div>

            <div className="inquiry-field">
              <label htmlFor="inquiry-email">Work email *</label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                placeholder="alex@company.com"
                required
              />
            </div>
          </div>

          <div className="inquiry-form-row">
            <div className="inquiry-field">
              <label htmlFor="inquiry-company">Company</label>
              <input
                id="inquiry-company"
                name="company"
                placeholder="Your organization"
              />
            </div>

            <div className="inquiry-field">
              <label htmlFor="inquiry-industry">Industry</label>
              <select id="inquiry-industry" name="industry" defaultValue="">
                <option value="" disabled>Select industry</option>
                <option value="Technology">Technology</option>
                <option value="Fintech">Fintech</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Education">Education</option>
                <option value="Retail & E-commerce">Retail & E-commerce</option>
                <option value="Real Estate">Real Estate</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="inquiry-field">
            <label htmlFor="inquiry-message">Project details *</label>
            <textarea
              id="inquiry-message"
              name="message"
              rows={5}
              placeholder="Tell us about your idea, challenge, or what you'd like to build..."
              required
            />
          </div>

          <div className="inquiry-submit-row">
            <p>
              By submitting, you agree to be contacted by the Cynbit team
              regarding your inquiry.
            </p>

            <button type="submit">
              Send inquiry <span>↗</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}