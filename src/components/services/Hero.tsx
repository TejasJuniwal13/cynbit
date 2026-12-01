
import Link from "next/link";

const serviceModules = [
  {
    number: "01",
    icon: "</>",
    title: "Custom Software",
    description: "Scalable platforms & applications",
    className: "module-software",
  },
  {
    number: "02",
    icon: "✳",
    title: "AI & Intelligent Systems",
    description: "Automation, intelligence & AI",
    className: "module-ai",
  },
  {
    number: "03",
    icon: "◈",
    title: "Digital Experiences",
    description: "Websites, interfaces & products",
    className: "module-digital",
  },
];

export default function ServicesHero() {
  return (
    <section className="services-hero">
      <div className="services-hero-grid" />
      <div className="services-hero-glow" />

      <div className="services-hero-inner">
        {/* LEFT: HERO COPY */}
        <div className="services-hero-content">
          <span className="services-eyebrow">
            <span className="eyebrow-line" />
            WHAT WE DO
          </span>

          <h1>
            Build smarter. Scale faster.
            <span> Go further.</span>
          </h1>

          <p>
            We engineer scalable software, intelligent AI systems and
            digital products that help businesses innovate, operate
            smarter and grow with confidence.
          </p>

          <div className="services-hero-actions">
            <Link href="/contact" className="services-btn-primary">
              Let's build something <span>↗</span>
            </Link>

            <Link href="#services" className="services-btn-secondary">
              Explore our capabilities <span>↓</span>
            </Link>
          </div>

          <div className="services-hero-note">
            <span className="status-dot" />
            FROM COMPLEX PROBLEMS TO WORKING SOLUTIONS
          </div>
        </div>

        {/* RIGHT: DIGITAL SOLUTIONS ECOSYSTEM */}
        <div className="service-ecosystem">
          <div className="ecosystem-orbit ecosystem-orbit-one" />
          <div className="ecosystem-orbit ecosystem-orbit-two" />

          <div className="ecosystem-top-label">
            <span className="ecosystem-live-dot" />
            OUR TECHNOLOGY ECOSYSTEM
          </div>

          {/* Connection lines */}
          <svg
            className="ecosystem-connections"
            viewBox="0 0 600 540"
            fill="none"
            aria-hidden="true"
          >
            <path
              className="ecosystem-line"
              d="M300 270 C220 220 170 160 150 125"
            />
            <path
              className="ecosystem-line"
              d="M300 270 C390 220 430 160 450 125"
            />
            <path
              className="ecosystem-line"
              d="M300 270 C300 355 300 385 300 435"
            />

            <circle cx="150" cy="125" r="4" fill="#55E6D0" />
            <circle cx="450" cy="125" r="4" fill="#55E6D0" />
            <circle cx="300" cy="435" r="4" fill="#55E6D0" />

            <circle className="ecosystem-pulse" r="4" fill="#B9FFF4">
              <animateMotion
                dur="4s"
                repeatCount="indefinite"
                path="M300 270 C220 220 170 160 150 125"
              />
            </circle>

            <circle className="ecosystem-pulse" r="4" fill="#B9FFF4">
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path="M300 270 C390 220 430 160 450 125"
              />
            </circle>

            <circle className="ecosystem-pulse" r="4" fill="#B9FFF4">
              <animateMotion
                dur="4.5s"
                repeatCount="indefinite"
                path="M300 270 C300 355 300 385 300 435"
              />
            </circle>
          </svg>

          {/* Central hub */}
          <div className="ecosystem-core">
            <div className="ecosystem-core-ring">
              <div className="ecosystem-core-icon">
                <span>C</span>
              </div>
            </div>

            <strong>CYNBIT</strong>
            <span>TECHNOLOGY PARTNER</span>
          </div>

          {/* Service cards */}
          {serviceModules.map((service) => (
            <div
              className={`ecosystem-module ${service.className}`}
              key={service.number}
            >
              <div className="ecosystem-module-top">
                <span className="ecosystem-module-number">
                  {service.number}
                </span>
                <span className="ecosystem-module-icon">
                  {service.icon}
                </span>
              </div>

              <strong>{service.title}</strong>
              <p>{service.description}</p>

              <div className="ecosystem-module-line">
                <span />
              </div>
            </div>
          ))}

          <div className="ecosystem-bottom-label">
            <span /> CONNECTING IDEAS. BUILDING IMPACT.
          </div>
        </div>
      </div>

      <div className="services-hero-bottom">
        <span>01 / OUR CAPABILITIES</span>
        <span>ENGINEERING WHAT'S NEXT</span>
      </div>
    </section>
  );
}
