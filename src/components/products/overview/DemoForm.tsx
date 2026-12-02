
"use client";

import { useRef, useState, type FormEvent } from "react";
import { products } from "./productData";

export default function ProductDemoForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const [selectedProduct, setSelectedProduct] = useState("Cynbit Studio");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSubmitted(false);

    const form = formRef.current;
    if (!form) return;

    const formData = new FormData(form);

    const payload = {
      product: selectedProduct,
      fullName: String(formData.get("name") || "").trim(),
      workEmail: String(formData.get("email") || "").trim(),
      companyName: String(formData.get("company") || "").trim(),
      message: String(formData.get("message") || "").trim(),
    };

    try {
      const response = await fetch("/api/product-demo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your demo request."
        );
      }

      // Clear every form field after successful submission.
      form.reset();

      // Reset selected product.
      setSelectedProduct("Cynbit Studio");

      // Show success message.
      setSubmitted(true);

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      ref={formRef}
      className="demo-form"
      onSubmit={handleSubmit}
    >
      <div className="demo-form-heading">
        <span>PRODUCT DEMONSTRATION</span>
        <h3>Request a demo.</h3>
      </div>

      <label>Select a product</label>

      <div className="demo-product-select">
        {products.map((product) => (
          <button
            type="button"
            key={product.name}
            className={selectedProduct === product.name ? "selected" : ""}
            onClick={() => setSelectedProduct(product.name)}
          >
            <span>{product.symbol}</span>
            {product.name}
            {selectedProduct === product.name && <i>✓</i>}
          </button>
        ))}
      </div>

      <div className="demo-input-grid">
        <div className="demo-field">
          <label htmlFor="demo-name">Full Name</label>
          <input
            id="demo-name"
            name="name"
            placeholder="e.g. Alex Thorne"
            required
            minLength={2}
            maxLength={150}
          />
        </div>

        <div className="demo-field">
          <label htmlFor="demo-email">Work Email</label>
          <input
            id="demo-email"
            name="email"
            type="email"
            placeholder="alex@company.com"
            required
            maxLength={255}
          />
        </div>
      </div>

      <div className="demo-field">
        <label htmlFor="demo-company">Company Name</label>
        <input
          id="demo-company"
          name="company"
          placeholder="e.g. Acme Corp"
          maxLength={200}
        />
      </div>

      <div className="demo-field">
        <label htmlFor="demo-message">How can we help?</label>
        <textarea
          id="demo-message"
          name="message"
          rows={4}
          placeholder="Tell us about your business or goals..."
          required
          minLength={10}
          maxLength={10000}
        />
      </div>

      {error && (
        <p className="demo-error" role="alert">
          {error}
        </p>
      )}

      {submitted && (
        <p className="demo-success-message" role="status">
          ✓ Your demo request has been submitted successfully!
        </p>
      )}

      <button
        className="demo-submit"
        type="submit"
        disabled={loading}
      >
        {loading
          ? "Submitting..."
          : `Request ${selectedProduct} Demo`}
        {!loading && <span>→</span>}
      </button>

      <small className="demo-note">
        {loading
          ? "Please wait while we submit your request..."
          : "Your information will be securely submitted to the Cynbit team."}
      </small>
    </form>
  );
}
