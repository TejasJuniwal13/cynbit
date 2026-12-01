
import Navbar from "@/components/home/Navbar";
import Hero from "@/components/services/Hero";

import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Custom Software Development",
    description:
      "Software built around your business—not the other way around. We design and engineer reliable applications that solve specific operational challenges.",
    capabilities: [
      "Custom web applications",
      "Business management systems",
      "SaaS product development",
      "API development and integration",
    ],
    icon: "⌘",
  },
  {
    number: "02",
    title: "AI & Intelligent Systems",
    description:
      "Make your business smarter with practical AI. We integrate intelligent capabilities into products and workflows to unlock new possibilities.",
    capabilities: [
      "AI-powered applications",
      "Machine learning solutions",
      "Computer vision systems",
      "Workflow automation",
    ],
    icon: "✳",
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "Digital experiences that look exceptional and perform reliably. We build responsive, accessible and scalable web products.",
    capabilities: [
      "Frontend engineering",
      "Full-stack development",
      "E-commerce experiences",
      "Performance optimisation",
    ],
    icon: "◈",
  },
  {
    number: "04",
    title: "Backend & Cloud Engineering",
    description:
      "The architecture behind dependable digital products. We build secure, scalable systems designed to handle real-world demands.",
    capabilities: [
      "Backend architecture",
      "Database design",
      "Cloud infrastructure",
      "System integration",
    ],
    icon: "⌘",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "We understand your business, users, objectives and technical requirements.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We turn the problem into a clear strategy, scope and technical direction.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We design, engineer and test the solution with a focus on quality.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We launch, learn from feedback and help your product keep improving.",
  },
];



export default function ServicesPage() {
  return (
    <>

      <Navbar/>

      <main className="services-page">

      <Hero/>
        {/* HERO
        <section className="services-hero">
          <div className="hero-grid" />
          <div className="services-hero-glow" />

          <div className="container services-hero-content">
            <div className="eyebrow">
              <span className="pulse-dot" />
              WHAT WE DO / OUR CAPABILITIES
            </div>

            <h1>
              Engineering ideas
              <br />
              into <span>real-world impact.</span>
            </h1>

            <p>
              From intelligent software to scalable digital platforms,
              we bring the right thinking and engineering together to
              help businesses move forward.
            </p>

            <div className="services-hero-actions">
              <Link href="#our-services" className="button button-primary">
                Explore our services <span>↓</span>
              </Link>
              <Link href="/#contact" className="services-text-link">
                Discuss a project <span>↗</span>
              </Link>
            </div>

            <div className="services-hero-meta">
              <span>STRATEGY · DESIGN · ENGINEERING</span>
              <span>BUILT FOR WHAT'S NEXT.</span>
            </div>
          </div>
        </section> */}

        

        {/* INTRO */}
        <section className="services-intro">
          <div className="container services-intro-layout">
            <div className="eyebrow dark-eyebrow">
              OUR EXPERTISE
            </div>

            <div>
              <h2>
                Technology is only valuable
                <br />
                when it <span>solves something.</span>
              </h2>
              <p>
                Every business has different challenges. Our approach
                starts by understanding yours, then combining the right
                technologies, people and processes to build a solution
                that makes a measurable difference.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICE CARDS */}
        <section className="services-offerings" id="our-services">
          <div className="container">
            <div className="services-section-heading">
              <div>
                <div className="eyebrow dark-eyebrow">
                  WHAT WE CAN BUILD
                </div>
                <h2>
                  Our core <span>services.</span>
                </h2>
              </div>
              <p>
                A focused set of engineering capabilities to take your
                business from an early idea to a working digital product.
              </p>
            </div>

            <div className="services-detail-grid">
              {services.map((service) => (
                <article
                  className="services-detail-card"
                  key={service.number}
                >
                  <div className="services-detail-top">
                    <span>{service.number} / 04</span>
                    <span className="services-detail-arrow">↗</span>
                  </div>

                  <div className="services-detail-icon">
                    {service.icon}
                  </div>

                  <h3>{service.title}</h3>
                  <p className="services-detail-description">
                    {service.description}
                  </p>

                  <div className="services-capabilities">
                    <span className="capabilities-label">
                      CAPABILITIES
                    </span>
                    {service.capabilities.map((capability) => (
                      <div
                        className="capability-item"
                        key={capability}
                      >
                        <span>↗</span>
                        {capability}
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* APPROACH */}
        <section className="services-approach">
          <div className="container services-approach-layout">
            <div className="services-approach-copy">
              <div className="eyebrow">
                OUR ENGINEERING PHILOSOPHY
              </div>
              <h2>
                Built with purpose.
                <br />
                <span>Designed to scale.</span>
              </h2>
              <p>
                We don't believe in adding technology just for the sake
                of it. We focus on choosing the right tools, building
                reliable foundations and delivering solutions that
                create long-term value.
              </p>
              <Link href="/#about" className="services-approach-link">
                More about Cynbit <span>↗</span>
              </Link>
            </div>

            <div className="services-principles">
              <div className="principle-row">
                <span>01</span>
                <div>
                  <h3>Problem-first thinking</h3>
                  <p>Understand the challenge before choosing the technology.</p>
                </div>
              </div>
              <div className="principle-row">
                <span>02</span>
                <div>
                  <h3>Engineering quality</h3>
                  <p>Build with maintainability, security and performance in mind.</p>
                </div>
              </div>
              <div className="principle-row">
                <span>03</span>
                <div>
                  <h3>Long-term perspective</h3>
                  <p>Create systems that can evolve as your business grows.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS */}
        <section className="services-process">
          <div className="container">
            <div className="services-section-heading">
              <div>
                <div className="eyebrow dark-eyebrow">
                  HOW WE WORK
                </div>
                <h2>
                  From challenge
                  <br />
                  to <span>solution.</span>
                </h2>
              </div>
              <p>
                A straightforward, collaborative process that keeps
                the work focused and the goals clear.
              </p>
            </div>

            <div className="services-process-grid">
              {process.map((step) => (
                <article className="services-process-card" key={step.number}>
                  <span className="services-process-number">
                    {step.number}
                  </span>
                  <div className="services-process-line" />
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="services-cta">
          <div className="container services-cta-inner">
            <div className="eyebrow">
              HAVE SOMETHING IN MIND?
            </div>
            <h2>
              Let's build something
              <br />
              <span>that matters.</span>
            </h2>
            <p>
              Tell us about your idea, your challenge or the product
              you're looking to build. Let's explore what's possible.
            </p>
            <Link href="/#contact" className="button button-primary">
              Start a conversation <span>↗</span>
            </Link>
            <div className="services-cta-decoration">C.</div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-main">
          <Link href="/" className="brand footer-brand">
            <span className="brand-mark">C</span>
            <span>
              cynbit<span className="brand-period">.</span>
            </span>
          </Link>
          <p>Technology that moves business forward.</p>
          <Link href="/" className="back-top">
            BACK TO HOME ↑
          </Link>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 Cynbit. All rights reserved.</span>
          <span>BUILT WITH PURPOSE.</span>
        </div>
      </footer>
    </>
  );
}
