// import Link from "next/link";

// const services = [
//   {
//     number: "01",
//     icon: "⌘",
//     title: "Software Engineering",
//     description:
//       "From product architecture to full-stack development, we build dependable software around the way your business actually works.",
//     tags: ["Web applications", "Backend systems", "Product development"],
//   },
//   {
//     number: "02",
//     icon: "✳",
//     title: "AI & Automation",
//     description:
//       "Turn repetitive work and complex workflows into intelligent systems that help your team move faster.",
//     tags: ["AI integration", "Workflow automation", "Intelligent systems"],
//   },
//   {
//     number: "03",
//     icon: "◈",
//     title: "Cloud & Infrastructure",
//     description:
//       "Build secure, scalable foundations that keep your applications reliable as your business grows.",
//     tags: ["Cloud architecture", "DevOps", "System scalability"],
//   },
//   {
//     number: "04",
//     icon: "↗",
//     title: "Digital Experiences",
//     description:
//       "Create intuitive digital experiences that communicate your value and make it easier for customers to engage.",
//     tags: ["UI/UX", "Web experiences", "Digital platforms"],
//   },
// ];

// const projects = [
//   {
//     number: "01",
//     category: "AI / INTELLIGENT SYSTEMS",
//     title: "Revio AI",
//     description:
//       "Exploring how intelligent systems can simplify workflows and make everyday operations more efficient.",
//     className: "project-visual-ai",
//     visualLabel: "INTELLIGENCE / SYSTEMS",
//     tags: ["AI", "Automation"],
//   },
//   {
//     number: "02",
//     category: "SAAS / DIGITAL PRODUCT",
//     title: "TenantEase",
//     description:
//       "A digital product concept focused on making property and tenant management more streamlined.",
//     className: "project-visual-tenant",
//     visualLabel: "PRODUCT / EXPERIENCE",
//     tags: ["SaaS", "Web platform"],
//   },
//   {
//     number: "03",
//     category: "DIGITAL ENGINEERING",
//     title: "Cynbit Studio",
//     description:
//       "A space for building digital solutions, experimenting with technology and turning ideas into products.",
//     className: "project-visual-studio",
//     visualLabel: "DESIGN / ENGINEERING",
//     tags: ["Engineering", "Product"],
//   },
// ];

// const processSteps = [
//   {
//     number: "01",
//     title: "Discover",
//     description:
//       "We understand your goals, users and the problem that actually needs solving.",
//   },
//   {
//     number: "02",
//     title: "Strategise",
//     description:
//       "We define the right approach, architecture and roadmap before we build.",
//   },
//   {
//     number: "03",
//     title: "Engineer",
//     description:
//       "We design, develop and test a solution built for real-world use.",
//   },
//   {
//     number: "04",
//     title: "Evolve",
//     description:
//       "We improve, optimise and help your solution grow with your business.",
//   },
// ];

// const products = [
//   {
//     name: "Revio AI",
//     category: "AI-POWERED PRODUCT",
//     description:
//       "Intelligent tools designed to make workflows simpler and more effective.",
//     symbol: "✳",
//   },
//   {
//     name: "TenantEase",
//     category: "PROPERTY TECHNOLOGY",
//     description:
//       "A digital approach to simplifying property and tenant management.",
//     symbol: "⌂",
//   },
//   {
//     name: "Cynbit Studio",
//     category: "DIGITAL INNOVATION",
//     description:
//       "An environment for exploring ideas and creating useful digital products.",
//     symbol: "◈",
//   },
// ];

// export function TrustBar() {
//   return (
//     <section className="trust-section">
//       <div className="container trust-inner">
//         <p>TECHNOLOGY THAT CONNECTS THE DOTS</p>

//         <div className="trust-items">
//           <span>ENGINEERING</span>
//           <i />
//           <span>INTELLIGENCE</span>
//           <i />
//           <span>INNOVATION</span>
//           <i />
//           <span>EXECUTION</span>
//         </div>
//       </div>
//     </section>
//   );
// }

// export function Services() {
//   return (
//     <section className="section services-section" id="services">
//       <div className="container">
//         <div className="section-heading-row">
//           <div className="section-heading-copy">
//             <span className="eyebrow dark-eyebrow">
//               <span className="eyebrow-index">01 /</span> WHAT WE DO
//             </span>

//             <h2>
//               Good ideas need
//               <br />
//               <span>great engineering.</span>
//             </h2>
//           </div>

//           <p className="section-intro">
//             We bring strategy, engineering and emerging technology together
//             to create solutions that make a measurable difference.
//           </p>
//         </div>

//         <div className="services-grid">
//           {services.map((service) => (
//             <article className="service-card" key={service.number}>
//               <div className="service-card-top">
//                 <span className="service-number">{service.number}</span>
//                 <span className="service-icon">{service.icon}</span>
//               </div>

//               <h3>{service.title}</h3>
//               <p>{service.description}</p>

//               <div className="service-tags">
//                 {service.tags.map((tag) => (
//                   <span key={tag}>{tag}</span>
//                 ))}
//               </div>

//               <Link href="/services"  className="text-link">
//                 Explore service <span>↗</span>
//               </Link>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export function WhyCynbit() {
//   return (
//     <section className="why-section">
//       <div className="container why-layout">
//         <div className="why-left">
//           <span className="eyebrow">
//             <span className="eyebrow-index">02 /</span> THE CYNBIT APPROACH
//           </span>

//           <h2>
//             Not just code.
//             <br />
//             <span>Clarity. Craft.</span>
//             <br />
//             Consequence.
//           </h2>

//           <p>
//             Technology should solve something meaningful. We focus on
//             understanding the problem first, making thoughtful decisions
//             and engineering solutions that work beyond the demo.
//           </p>

//           <Link href="/about" className="button button-light-outline">
//             More about Cynbit <span>↗</span>
//           </Link>
//         </div>

//         <div className="why-right">
//           <div className="why-feature">
//             <span className="why-feature-number">01</span>
//             <div>
//               <h3>Think beyond the brief</h3>
//               <p>
//                 We look at the bigger picture: your users, your business
//                 and what success should actually look like.
//               </p>
//             </div>
//             <span className="why-feature-arrow">↗</span>
//           </div>

//           <div className="why-feature">
//             <span className="why-feature-number">02</span>
//             <div>
//               <h3>Build with intention</h3>
//               <p>
//                 The right tools, thoughtful architecture and clean
//                 execution matter more than unnecessary complexity.
//               </p>
//             </div>
//             <span className="why-feature-arrow">↗</span>
//           </div>

//           <div className="why-feature">
//             <span className="why-feature-number">03</span>
//             <div>
//               <h3>Stay invested in outcomes</h3>
//               <p>
//                 We care about what happens after launch, not just
//                 getting a project across the finish line.
//               </p>
//             </div>
//             <span className="why-feature-arrow">↗</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

// export function SelectedWork() {
//   return (
//     <section className="section work-section" id="work">
//       <div className="container">
//         <div className="section-heading-row">
//           <div className="section-heading-copy">
//             <span className="eyebrow dark-eyebrow">
//               <span className="eyebrow-index">03 /</span> SELECTED WORK
//             </span>

//             <h2>
//               Ideas turned into
//               <br />
//               <span>something real.</span>
//             </h2>
//           </div>

//           <Link href="/work" className="button button-dark-outline">
//             View all work <span>↗</span>
//           </Link>
//         </div>

//         <div className="projects-grid">
//           {projects.map((project) => (
//             <article className="project-card" key={project.number}>
//               <div className={`project-visual ${project.className}`}>
//                 <div className="project-visual-top">
//                   <span>{project.visualLabel}</span>
//                   <span>{project.number} / 03</span>
//                 </div>

//                 <div className="project-artwork">
//                   {project.number === "01" && (
//                     <div className="ai-art">
//                       <div className="ai-ring ai-ring-one" />
//                       <div className="ai-ring ai-ring-two" />
//                       <div className="ai-core">✳</div>
//                       <span className="ai-node ai-node-one" />
//                       <span className="ai-node ai-node-two" />
//                       <span className="ai-node ai-node-three" />
//                     </div>
//                   )}

//                   {project.number === "02" && (
//                     <div className="tenant-art">
//                       <div className="tenant-window">
//                         <div className="tenant-window-bar">
//                           <span />
//                           <span />
//                           <span />
//                         </div>
//                         <div className="tenant-window-content">
//                           <div className="tenant-side" />
//                           <div className="tenant-main">
//                             <div className="tenant-line" />
//                             <div className="tenant-line short" />
//                             <div className="tenant-blocks">
//                               <span />
//                               <span />
//                               <span />
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}

//                   {project.number === "03" && (
//                     <div className="studio-art">
//                       <div className="studio-square studio-square-one" />
//                       <div className="studio-square studio-square-two" />
//                       <div className="studio-square studio-square-three" />
//                       <div className="studio-center">C.</div>
//                     </div>
//                   )}
//                 </div>

//                 <span className="project-visual-caption">CYNBIT / DIGITAL</span>
//               </div>

//               <div className="project-details">
//                 <div>
//                   <span className="project-category">{project.category}</span>
//                   <h3>{project.title}</h3>
//                   <p>{project.description}</p>
//                 </div>

//                 <span className="project-arrow">↗</span>
//               </div>

//               <div className="project-tags">
//                 {project.tags.map((tag) => (
//                   <span key={tag}>{tag}</span>
//                 ))}
//               </div>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export function Process() {
//   return (
//     <section className="process-section">
//       <div className="container">
//         <div className="process-heading">
//           <span className="eyebrow">
//             <span className="eyebrow-index">04 /</span> HOW WE WORK
//           </span>

//           <h2>
//             A thoughtful process.
//             <br />
//             <span>Better outcomes.</span>
//           </h2>

//           <p>
//             Clear thinking at every stage. No unnecessary complexity,
//             no building for the sake of building.
//           </p>
//         </div>

//         <div className="process-grid">
//           {processSteps.map((step, index) => (
//             <article className="process-card" key={step.number}>
//               <div className="process-card-top">
//                 <span>{step.number}</span>
//                 <span className="process-symbol">
//                   {index === 0 ? "⌕" : index === 1 ? "◎" : index === 2 ? "⌘" : "↗"}
//                 </span>
//               </div>

//               <h3>{step.title}</h3>
//               <p>{step.description}</p>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export function Products() {
//   return (
//     <section className="section products-section">
//       <div className="container">
//         <div className="section-heading-row">
//           <div className="section-heading-copy">
//             <span className="eyebrow dark-eyebrow">
//               <span className="eyebrow-index">05 /</span> BEYOND SERVICES
//             </span>

//             <h2>
//               Building our own
//               <br />
//               <span>digital future.</span>
//             </h2>
//           </div>

//           <p className="section-intro">
//             We also explore and develop digital products that address
//             practical challenges through thoughtful technology.
//           </p>
//         </div>

//         <div className="products-grid">
//           {products.map((product, index) => (
//             <article className="product-card" key={product.name}>
//               <div className={`product-symbol product-symbol-${index + 1}`}>
//                 {product.symbol}
//               </div>

//               <span className="product-category">{product.category}</span>
//               <h3>{product.name}</h3>
//               <p>{product.description}</p>

//               <Link href="/products" className="text-link">
//                 Discover product <span>↗</span>
//               </Link>
//             </article>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// export function Testimonials() {
//   return (
//     <section className="testimonial-section">
//       <div className="container testimonial-layout">
//         <div className="testimonial-side">
//           <span className="eyebrow">
//             <span className="eyebrow-index">06 /</span> WORKING TOGETHER
//           </span>

//           <h2>
//             Great work
//             <br />
//             starts with
//             <br />
//             <span>trust.</span>
//           </h2>

//           <p>
//             Strong partnerships are built through open communication,
//             thoughtful execution and a shared commitment to doing things well.
//           </p>
//         </div>

//         <div className="testimonial-main">
//           <span className="quote-mark">“</span>

//           <blockquote>
//             The best technology partnerships don't just deliver a product.
//             They bring clarity to the problem and confidence in the way forward.
//           </blockquote>

//           <div className="testimonial-attribution">
//             <span className="testimonial-avatar">C</span>
//             <div>
//               <strong>The Cynbit approach</strong>
//               <span>Built around collaboration and outcomes</span>
//             </div>
//           </div>

//           <p className="testimonial-note">
//             Replace this section with an approved client testimonial and
//             attribution before publishing it as a customer quote.
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// }

// export function CareersCTA() {
//   return (
//     <section className="careers-section">
//       <div className="container careers-inner">
//         <div>
//           <span className="eyebrow dark-eyebrow">
//             <span className="eyebrow-index">07 /</span> PEOPLE AT CYNBIT
//           </span>

//           <h2>
//             Curious minds.
//             <br />
//             <span>Meaningful work.</span>
//           </h2>

//           <p>
//             We value people who think independently, learn continuously
//             and enjoy turning challenging problems into useful solutions.
//           </p>
//         </div>

//         <Link href="/careers" className="button button-dark">
//           Explore opportunities <span>↗</span>
//         </Link>
//       </div>
//     </section>
//   );
// }

// export function ContactCTA() {
//   return (
//     <section className="contact-section">
//       <div className="container contact-inner">
//         <span className="eyebrow">
//           <span className="eyebrow-index">08 /</span> HAVE SOMETHING IN MIND?
//         </span>

//         <h2>
//           Let's build
//           <br />
//           <span>what's next.</span>
//         </h2>

//         <div className="contact-bottom">
//           <p>
//             Have a challenge, an idea or a product in mind?
//             Let's talk about what we can create together.
//           </p>

//           <Link href="/contact" className="button button-primary">
//             Start a conversation <span>↗</span>
//           </Link>
//         </div>

//         <div className="contact-decoration">C.</div>
//       </div>
//     </section>
//   );
// }



import Link from "next/link";

const services = [
  {
    number: "01",
    title: "Custom Software",
    description:
      "Purpose-built digital products and platforms designed around the way your business works.",
    tags: ["Web applications", "Backend systems", "APIs"],
  },
  {
    number: "02",
    title: "AI & Intelligent Systems",
    description:
      "Practical AI solutions that turn complex workflows into smarter, faster operations.",
    tags: ["AI integration", "Automation", "Machine learning"],
  },
  {
    number: "03",
    title: "Digital Experiences",
    description:
      "Thoughtful, high-performance digital experiences that make technology easier to use.",
    tags: ["UI / UX", "Web experiences", "Product design"],
  },
];

const principles = [
  [
    "01",
    "Understand the problem",
    "We start with your business goals, users and real-world constraints.",
  ],
  [
    "02",
    "Design the right solution",
    "We shape a clear technical direction before building.",
  ],
  [
    "03",
    "Build with purpose",
    "We engineer, test and refine every part of the experience.",
  ],
  [
    "04",
    "Keep moving forward",
    "We learn from feedback and improve as your business evolves.",
  ],
];

export default function HomeSections() {
  return (
    <>
      {/* INTRO STRIP */}
      <section className="intro-strip">
        <div className="container intro-inner">
          <p>
            GOOD TECHNOLOGY DOES MORE THAN WORK.
            <span> IT MOVES YOU FORWARD.</span>
          </p>
          <span className="intro-index">01 / THE CYNBIT APPROACH</span>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section services-section" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">WHAT WE DO</div>
              <h2>
                Ideas into systems.
                <br />
                <span>Systems into impact.</span>
              </h2>
            </div>

            <p>
              From the first idea to the finished product, we bring
              strategy, design and engineering together to solve
              meaningful problems.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span>{service.number} / 03</span>
                  <span className="service-arrow">↗</span>
                </div>

                <div className="service-symbol">
                  {service.number === "01"
                    ? "⌘"
                    : service.number === "02"
                      ? "✳"
                      : "◈"}
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-tags">
                  {service.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <Link href="/services" className="text-link">
                  Explore service <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="container about-layout">
          <div className="about-visual">
            <div className="about-visual-grid" />
            <div className="about-big-letter">
              C<span>.</span>
            </div>
            <div className="about-visual-label">
              THINK CLEARLY. BUILD BOLDLY.
            </div>
            <div className="about-corner">
              CNBT
              <br />
              EST. IN IDEAS
            </div>
          </div>

          <div className="about-copy">
            <div className="eyebrow dark-eyebrow">
              A DIFFERENT WAY TO BUILD
            </div>

            <h2>
              Technology should
              <br />
              solve <span>real problems.</span>
            </h2>

            <p>
              We believe great technology starts with understanding.
              Understanding the people who use it, the challenges
              businesses face and the outcomes that actually matter.
            </p>

            <p>
              Cynbit brings thoughtful problem-solving and serious
              engineering together to create solutions built for
              the real world—not just the demo.
            </p>

            <Link href="/about" className="text-link">
              Get to know us <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* APPROACH SECTION */}
      <section className="section approach-section" id="work">
        <div className="container">
          <div className="section-heading">
            <div>
              <div className="eyebrow dark-eyebrow">HOW WE WORK</div>
              <h2>
                Clear thinking.
                <br />
                <span>Careful execution.</span>
              </h2>
            </div>

            <p>
              Good outcomes are not accidental. They come from
              asking better questions, making deliberate decisions
              and improving at every step.
            </p>
          </div>

          <div className="process-list">
            {principles.map(([number, title, description]) => (
              <article className="process-item" key={number}>
                <span className="process-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className="process-plus">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* STATEMENT SECTION */}
      <section className="statement-section">
        <div className="container statement-inner">
          <div className="eyebrow">THE NEXT STEP STARTS HERE</div>

          <h2>
            Have a challenge
            <br />
            worth <span>solving?</span>
          </h2>

          <p>
            Let's turn your next big idea into something real.
            Tell us what you're working on.
          </p>

          <Link href="/contact" className="button button-primary">
            Start a conversation <span>↗</span>
          </Link>

          <div className="statement-decoration">C.</div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">
        <div className="container contact-layout">
          <div>
            <div className="eyebrow dark-eyebrow">
              LET'S BUILD SOMETHING
            </div>

            <h2>
              Tell us what
              <br />
              you're <span>thinking.</span>
            </h2>

            <p>
              Whether you have a defined project or an early-stage
              idea, we'd love to hear about it.
            </p>
          </div>

          <div className="contact-card">
            <span className="contact-card-label">
              HAVE A PROJECT IN MIND?
            </span>

            <h3>Let's make it happen.</h3>

            <p>
              Reach out and tell us a little about the challenge
              you're trying to solve.
            </p>

            <a
              className="contact-email"
              href="mailto:hello@cynbit.com"
            >
              hello@cynbit.com <span>↗</span>
            </a>

            <div className="contact-card-foot">
              <span>OPEN TO NEW IDEAS</span>
              <span className="pulse-dot" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
