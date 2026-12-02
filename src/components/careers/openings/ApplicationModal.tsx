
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
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitting(true);
    setError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const payload = {
      jobTitle,
      fullName: String(formData.get("name") || "").trim(),
      email: String(formData.get("email") || "").trim(),
      phone: String(formData.get("phone") || "").trim(),
      linkedinUrl: String(formData.get("linkedin") || "").trim(),
      portfolioUrl: String(formData.get("portfolio") || "").trim(),
      resumeUrl: String(formData.get("resume") || "").trim(),
      motivation: String(formData.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/job-application", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your application."
        );
      }

      form.reset();
      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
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

        {success ? (
          <div className="application-success">
            <h3>Application submitted!</h3>
            <p>
              Thank you for your interest in joining Cynbit.
              Your application has been received successfully.
            </p>
            <button
              type="button"
              className="application-submit"
              onClick={onClose}
            >
              Close <span>↗</span>
            </button>
          </div>
        ) : (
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
                <label htmlFor="application-linkedin">
                  LinkedIn Profile
                </label>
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

            {error && (
              <p className="application-error" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="application-submit"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit application"}
              {!submitting && <span>↗</span>}
            </button>

            <small className="application-form-note">
              Your application details will be securely submitted to Cynbit.
            </small>
          </form>
        )}
      </div>
    </div>
  );
}
