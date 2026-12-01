import Link from "next/link";

const footerLinks = [
  {
    heading: "Explore",
    links: [
      { label: "Services", href: "/solutions" },
      { label: "Our work", href: "/work" },
      { label: "Products", href: "/products" },
      { label: "About us", href: "/about" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link href="/" className="brand footer-brand">
              <span className="brand-mark">C</span>
              <span className="brand-name">cynbit<span>.</span></span>
            </Link>

            <p>
              Thoughtful technology.
              <br />
              Meaningful outcomes.
            </p>
          </div>

          <div className="footer-navigation">
            {footerLinks.map((group) => (
              <div className="footer-link-group" key={group.heading}>
                <h3>{group.heading}</h3>

                {group.links.map((link) => (
                  <Link href={link.href} key={link.label}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ))}

            <div className="footer-link-group">
              <h3>Get in touch</h3>
              <Link href="/contact">Start a project ↗</Link>
              <span>Let's create something useful.</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Cynbit. All rights reserved.</span>

          <div>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </div>

          <span>DESIGNED WITH INTENTION.</span>
        </div>
      </div>
    </footer>
  );
}