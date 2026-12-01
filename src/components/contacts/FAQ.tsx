const faqs = [
  {
    question: "How can I start a project with Cynbit?",
    answer:
      "Share your requirements through our enquiry form or email. Our team will review your goals and get in touch to discuss the next steps.",
  },
  {
    question: "Do you offer custom AI and automation solutions?",
    answer:
      "Yes. We work on custom AI solutions, intelligent agents, LLM integrations and automated workflows designed around business requirements.",
  },
  {
    question: "Where is Cynbit Technologies located?",
    answer:
      "Our headquarters is in Pratap Nagar, Jaipur, Rajasthan. We work with clients and teams across locations.",
  },
  {
    question: "Can I apply for an internship or join the team?",
    answer:
      "Absolutely. Visit our Careers page to explore available opportunities and submit your application.",
  },
];

export default function ContactFAQ() {
  return (
    <section className="contact-faq-section">
      <div className="contact-faq-intro">
        <span className="contact-section-label">04 / QUICK ANSWERS</span>
        <h2>
          Common
          <br />
          <span>inquiries.</span>
        </h2>
        <p>
          A few things you might want to know before getting in touch.
        </p>
      </div>

      <div className="contact-faq-list">
        {faqs.map((faq, index) => (
          <details className="contact-faq-item" key={faq.question}>
            <summary>
              <span className="faq-index">0{index + 1}</span>
              <span className="faq-question">{faq.question}</span>
              <span className="faq-toggle">+</span>
            </summary>
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}