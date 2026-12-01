import Link from "next/link";

const portals = [
  {
    number: "01",
    title: "BitElevate Program",
    description: "Explore learning opportunities and career development.",
    href: "/bitelelvate",
    label: "Explore program",
  },
  {
    number: "02",
    title: "Join the Cynbit team",
    description: "Build meaningful technology with our engineering team.",
    href: "/careers",
    label: "View careers",
  },
];

export default function SpecializedPortals() {
  return (
    <section className="specialized-portals">
      <div className="specialized-portals-heading">
        <span className="contact-section-label">03 / OTHER ENQUIRIES</span>
        <h2>Looking for something else?</h2>
      </div>

      <div className="specialized-portals-grid">
        {portals.map((portal) => (
          <Link href={portal.href} className="portal-card" key={portal.number}>
            <span className="portal-number">{portal.number}</span>
            <div>
              <h3>{portal.title}</h3>
              <p>{portal.description}</p>
              <span className="portal-link">
                {portal.label} <span>↗</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}