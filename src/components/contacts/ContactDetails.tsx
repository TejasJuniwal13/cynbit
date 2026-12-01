const contactMethods = [
  {
    number: "01",
    label: "EMAIL",
    title: "Write to us",
    details: ["opportunities@cynbit.in", "support@cynbit.in"],
    href: "mailto:opportunities@cynbit.in",
  },
  {
    number: "02",
    label: "PHONE",
    title: "Talk to our team",
    details: ["+91 89479 62667", "+91 78912 09777"],
    href: "tel:+918947962667",
  },
  {
    number: "03",
    label: "LOCATION",
    title: "Visit our office",
    details: ["32/115 Pratap Nagar", "Jaipur, Rajasthan 302033"],
    href: "https://www.google.com/maps/search/?api=1&query=32%2F115+Pratap+Nagar+Jaipur+Rajasthan+302033",
  },
];

export default function ContactDetails() {
  return (
    <section className="contact-details-section">
      <div className="contact-details-heading">
        <span className="contact-section-label">02 / GET IN TOUCH</span>
        <h2>
          Good conversations
          <br />
          <span>build great things.</span>
        </h2>
      </div>

      <div className="contact-details-grid">
        {contactMethods.map((item) => (
          <a
            href={item.href}
            key={item.number}
            className="contact-detail-card"
            target={item.number === "03" ? "_blank" : undefined}
            rel={item.number === "03" ? "noreferrer" : undefined}
          >
            <div className="contact-detail-top">
              <span>{item.label}</span>
              <span>{item.number}</span>
            </div>

            <h3>{item.title}</h3>

            <div className="contact-detail-values">
              {item.details.map((detail) => (
                <span key={detail}>{detail}</span>
              ))}
            </div>

            <div className="contact-detail-arrow">↗</div>
          </a>
        ))}
      </div>
    </section>
  );
}