
"use client";

import { useState, type FormEvent } from "react";
import { products } from "./productData";

export default function ProductDemoForm() {
  const [selectedProduct, setSelectedProduct] = useState("Cynbit Studio");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const company = String(form.get("company") || "");
    const message = String(form.get("message") || "");

    const subject = encodeURIComponent(`Demo Request — ${selectedProduct}`);

    const body = encodeURIComponent(
      `Product: ${selectedProduct}\n` +
        `Name: ${name}\n` +
        `Email: ${email}\n` +
        `Company: ${company}\n\n` +
        `Message:\n${message}`
    );

    window.location.href =
      `mailto:opportunities@cynbit.in?subject=${subject}&body=${body}`;
  }

  return (
    <form className="demo-form" onSubmit={handleSubmit}>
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
          />
        </div>
      </div>

      <div className="demo-field">
        <label htmlFor="demo-company">Company Name</label>
        <input
          id="demo-company"
          name="company"
          placeholder="e.g. Acme Corp"
        />
      </div>

      <div className="demo-field">
        <label htmlFor="demo-message">How can we help?</label>
        <textarea
          id="demo-message"
          name="message"
          rows={4}
          placeholder="Tell us about your business or goals..."
        />
      </div>

      <button className="demo-submit" type="submit">
        Request {selectedProduct} Demo <span>→</span>
      </button>

      <small className="demo-note">
        Your email app will open with your request ready to send.
      </small>
    </form>
  );
}
