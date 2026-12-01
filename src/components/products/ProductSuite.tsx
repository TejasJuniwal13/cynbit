"use client";


import Demo from "../products/overview/DemoForm"
import {products} from "../products/product.details"
import { studioFeatures } from "../products/product.details";
import { studioUsps } from "../products/product.details";


function SectionEyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`product-eyebrow ${light ? "light" : ""}`}>
      <span />
      {children}
    </div>
  );
}

function ProductSuiteHero() {
  return (
    <section className="product-hero">
      <div className="product-hero-grid" />

      <div className="product-hero-orbit orbit-one" />
      <div className="product-hero-orbit orbit-two" />

      <div className="product-container product-hero-inner">
        <SectionEyebrow light>
          <span className="eyebrow-icon">▦</span>
          Proprietary software suite
        </SectionEyebrow>

        <h1>
          The Cynbit
          <br />
          <span>Product Ecosystem.</span>
        </h1>

        <p className="product-hero-description">
          We build specialized SaaS ecosystems and AI-powered platforms
          designed to bridge the gap between individual potential and
          enterprise excellence.
        </p>

        <div className="product-hero-bottom">
          <a href="#product-index" className="product-primary-link">
            Explore our products <span>↗</span>
          </a>

          <div className="product-hero-count">
            <strong>03</strong>
            <span>Purpose-built platforms</span>
          </div>
        </div>

        <div className="hero-floating-label label-top">
          <span>✳</span> Intelligence
        </div>
        <div className="hero-floating-label label-bottom">
          <span>◈</span> Innovation
        </div>
      </div>
    </section>
  );
}

function ProductIndex() {
  return (
    <section className="product-index" id="product-index">
      <div className="product-container">
        <div className="product-index-heading">
          <div>
            <SectionEyebrow>Explore the ecosystem</SectionEyebrow>
            <h2>
              Three platforms.
              <br />
              <span>One vision.</span>
            </h2>
          </div>

          <p>
            Purpose-built products designed around the people, businesses and
            ideas shaping tomorrow.
          </p>
        </div>

        <div className="product-index-grid">
          {products.map((product) => (
            <a
              href={product.href}
              className="product-index-card"
              key={product.number}
            >
              <div className="product-index-card-top">
                <span>{product.category}</span>
                <span className="product-index-arrow">↗</span>
              </div>

              <div className="product-index-symbol">{product.symbol}</div>

              <div>
                <span className="product-index-number">{product.number}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function StudioDashboard() {
  return (
    <div className="studio-visual">
      <div className="studio-window">
        <div className="studio-window-bar">
          <div className="window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>cynbit.studio / dashboard</span>
          <span className="window-status">● LIVE</span>
        </div>

        <div className="studio-dashboard">
          <aside className="studio-sidebar">
            <div className="studio-logo">✳</div>
            <span className="active">⌂</span>
            <span>⌘</span>
            <span>◎</span>
            <span>▤</span>
            <span>⚙</span>
          </aside>

          <div className="studio-main">
            <div className="studio-welcome">
              <div>
                <span>YOUR LEARNING SPACE</span>
                <h3>Keep building, Alex.</h3>
              </div>
              <div className="studio-avatar">A</div>
            </div>

            <div className="studio-progress-card">
              <div>
                <span>YOUR SKILL JOURNEY</span>
                <h4>Full Stack Development</h4>
                <p>You're making consistent progress.</p>
              </div>

              <div className="studio-progress-ring">
                <strong>72%</strong>
                <span>Progress</span>
              </div>
            </div>

            <div className="studio-dashboard-grid">
              <div className="studio-mini-card">
                <span>Current XP</span>
                <strong>2,480</strong>
                <small>↗ Keep going</small>
              </div>
              <div className="studio-mini-card">
                <span>Missions done</span>
                <strong>18</strong>
                <small>Out of 24</small>
              </div>
            </div>

            <div className="studio-mission">
              <div className="mission-icon">⌘</div>
              <div>
                <span>NEXT RECOMMENDED MISSION</span>
                <strong>Build a REST API</strong>
                <small>Intermediate · 35 min</small>
              </div>
              <span className="mission-arrow">↗</span>
            </div>
          </div>
        </div>
      </div>

      <div className="studio-floating-tag">
        <span>✳</span>
        AI-powered evaluation
      </div>
    </div>
  );
}

function StudioSection() {
  return (
    <section className="studio-section product-detail-section" id="studio">
      <div className="product-container">
        <div className="product-detail-heading">
          <div>
            <SectionEyebrow light>
              <span className="eyebrow-icon">✳</span>
              AI-powered career growth lab
            </SectionEyebrow>

            <div className="product-name-row">
              <span className="product-brand-mark">✳</span>
              <h2>Cynbit Studio</h2>
            </div>

            <h3>
              Not just another
              <br />
              coding platform.
            </h3>

            <p className="product-detail-description">
              Cynbit Studio helps students and developers move from learning
              to employability through adaptive coding paths, AI-evaluated
              missions, and institutional-grade career tools.
            </p>

            <a href="#product-demo" className="product-light-link">
              Start Building Legacy <span>↗</span>
            </a>
          </div>

          <StudioDashboard />
        </div>

        <div className="studio-engine">
          <div className="product-subheading">
            <div>
              <span>01 / THE SKILL ENGINE</span>
              <h3>Adaptive learning. Intelligent evaluation.</h3>
            </div>
            <p>
              Every user gets a personalized journey. Identify your level,
              follow structured paths, and receive real-time AI feedback on
              your code quality.
            </p>
          </div>

          <div className="studio-feature-grid">
            {studioFeatures.map((feature) => (
              <div className="studio-feature" key={feature.title}>
                <span className="studio-feature-icon">{feature.icon}</span>
                <h4>{feature.title}</h4>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="studio-process">
            {[
              ["⌘", "Logic"],
              ["ϟ", "Execution"],
              ["✳", "AI Review"],
              ["✓", "Quality"],
            ].map(([icon, label], index) => (
              <div className="studio-process-item" key={label}>
                <div className="process-icon">{icon}</div>
                <span>{label}</span>
                {index !== 3 && <i className="process-line" />}
              </div>
            ))}
          </div>
        </div>

        <div className="studio-career">
          <div className="career-copy">
            <span>02 / BUILT FOR EMPLOYABILITY</span>
            <h3>
              Learning is the beginning.
              <br />
              <span>Your career is the outcome.</span>
            </h3>
            <p>
              A connected career preparation ecosystem that helps learners
              demonstrate their skills and move towards opportunities.
            </p>
          </div>

          <div className="career-tools">
            <div><span>◉</span> AI Mock Interviews</div>
            <div><span>▤</span> AI Resume Engine</div>
            <div><span>⌘</span> Job Matcher Analysis</div>
            <div><span>✳</span> Legacy Profiles</div>
          </div>
        </div>

        <div className="studio-radar">
          <div className="radar-copy">
            <span>03 / VERIFIED PROOF</span>
            <h3>
              Your skills deserve
              <br />
              to be seen.
            </h3>
            <p>
              Track technical growth across logic and execution. XP and
              certificates turn effort into visible proof.
            </p>
            <div className="radar-tags">
              <span>✦ Gamified progress</span>
              <span>✓ Certificates (B / I / A)</span>
            </div>
          </div>

          <div className="radar-visual">
            <div className="radar-ring radar-ring-outer" />
            <div className="radar-ring radar-ring-middle" />
            <div className="radar-ring radar-ring-inner" />
            <div className="radar-center">✳</div>
            <span className="radar-label radar-label-one">LOGIC</span>
            <span className="radar-label radar-label-two">EXECUTION</span>
            <span className="radar-label radar-label-three">QUALITY</span>
            <span className="radar-label radar-label-four">PROBLEM SOLVING</span>
          </div>
        </div>

        <div className="studio-usp">
          <div className="product-subheading">
            <div>
              <span>04 / THE STUDIO ADVANTAGE</span>
              <h3>One ecosystem. Six reasons.</h3>
            </div>
          </div>

          <div className="studio-usp-grid">
            {studioUsps.map((item) => (
              <div className="studio-usp-card" key={item.number}>
                <span>{item.number}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <blockquote className="studio-quote">
          “What if your coding platform knew where you stand, challenged you at
          the right level, and helped you present yourself to companies?”
          <span>THE STUDIO VISION</span>
        </blockquote>
      </div>
    </section>
  );
}

function TenantDashboard() {
  return (
    <div className="tenant-visual">
      <div className="tenant-window">
        <div className="tenant-window-header">
          <div className="tenant-brand"><span>⌂</span> TenantEase</div>
          <div className="tenant-user">AD</div>
        </div>

        <div className="tenant-dashboard">
          <aside className="tenant-sidebar">
            <span className="selected">▦</span>
            <span>⌂</span>
            <span>♙</span>
            <span>₹</span>
            <span>▤</span>
            <span>⚙</span>
          </aside>

          <div className="tenant-main">
            <div className="tenant-heading">
              <div>
                <small>PROPERTY OVERVIEW</small>
                <h3>Good morning, Alex.</h3>
              </div>
              <span>⌕</span>
            </div>

            <div className="tenant-stats">
              <div>
                <small>Total Properties</small>
                <strong>12</strong>
                <span>Across 3 locations</span>
              </div>
              <div>
                <small>Occupied Units</small>
                <strong>86%</strong>
                <span>↗ Occupancy rate</span>
              </div>
              <div>
                <small>Monthly Collection</small>
                <strong>₹4.8L</strong>
                <span>↗ Revenue overview</span>
              </div>
            </div>

            <div className="tenant-chart">
              <div className="tenant-chart-title">
                <strong>Collection overview</strong>
                <span>Last 6 months</span>
              </div>
              <div className="tenant-bars">
                {[38, 56, 46, 72, 61, 89, 76, 100, 82, 92, 70, 95].map(
                  (height, index) => (
                    <i key={index} style={{ height: `${height}%` }} />
                  )
                )}
              </div>
              <div className="tenant-chart-labels">
                <span>JAN</span><span>FEB</span><span>MAR</span>
                <span>APR</span><span>MAY</span><span>JUN</span>
              </div>
            </div>

            <div className="tenant-payment">
              <span className="tenant-payment-icon">✓</span>
              <div>
                <strong>Rent collection updated</strong>
                <small>All payment records are synced</small>
              </div>
              <span className="tenant-payment-status">Updated</span>
            </div>
          </div>
        </div>
      </div>

      <div className="tenant-floating-tag">
        <span>✓</span> Property operations, simplified
      </div>
    </div>
  );
}

function TenantEaseSection() {
  return (
    <section
      className="tenant-section product-detail-section"
      id="tenantease"
    >
      <div className="product-container">
        <div className="tenant-heading-grid">
          <div>
            <SectionEyebrow>
              <span className="eyebrow-icon">⌂</span>
              Smart property management
            </SectionEyebrow>

            <div className="product-name-row">
              <span className="tenant-brand-mark">⌂</span>
              <h2>TenantEase</h2>
            </div>

            <h3>
              Property management,
              <br />
              without the chaos.
            </h3>
          </div>

          <div className="tenant-intro">
            <span>FLAGSHIP SAAS / 02</span>
            <p>
              A smart property and tenant management platform that replaces
              manual chaos with one centralized system. Manage properties,
              track tenants, and automate rent collection from a single
              dashboard.
            </p>
            <a href="#product-demo" className="product-dark-link">
              Schedule a Tour <span>↗</span>
            </a>
          </div>
        </div>

        <TenantDashboard />

        <div className="tenant-finance">
          <div className="tenant-finance-copy">
            <span>01 / FINANCIAL CONTROL</span>
            <h3>Rent & payment intelligence.</h3>
            <p>
              Never miss or forget payments. Track monthly rent, record
              transactions, and view pending dues with automated,
              system-driven reminders.
            </p>
          </div>

          <div className="tenant-finance-grid">
            <div>
              <span>◷</span>
              <h4>Auto Reminders</h4>
              <p>System-driven chasing</p>
            </div>
            <div>
              <span>↻</span>
              <h4>Payment Audit</h4>
              <p>Full digital history</p>
            </div>
            <div className="tenant-efficiency">
              <small>COLLECTION EFFICIENCY</small>
              <strong>100%</strong>
              <p>Target collection visibility</p>
            </div>
          </div>
        </div>

        <div className="tenant-capabilities">
          <div className="tenant-capability">
            <div className="tenant-capability-icon">▦</div>
            <div>
              <span>02 / UNIT TRACKING</span>
              <h3>Know every unit. At a glance.</h3>
              <p>
                Add buildings and rooms. Track availability instantly.
                No more confusion about vacancy status.
              </p>
            </div>
          </div>

          <div className="tenant-capability">
            <div className="tenant-capability-icon">♙</div>
            <div>
              <span>03 / TENANT PROFILES</span>
              <h3>Every tenant, organized.</h3>
              <p>
                Structured digital profiles with ID verification, contacts,
                and historical data, all in one secure place.
              </p>
            </div>
          </div>

          <div className="tenant-capability">
            <div className="tenant-capability-icon">▥</div>
            <div>
              <span>04 / BUSINESS DASHBOARD</span>
              <h3>Make decisions with clarity.</h3>
              <p>
                Occupancy rates and revenue trends give you a clearer picture
                of your property business.
              </p>
            </div>
          </div>
        </div>

        <blockquote className="tenant-quote">
          “Run your property business without the chaos of notebooks and
          scattered chats.”
          <span>ARCHITECTURAL SIMPLICITY</span>
        </blockquote>
      </div>
    </section>
  );
}

function RevioDashboard() {
  return (
    <div className="revio-visual">
      <div className="revio-window">
        <div className="revio-window-header">
          <div className="revio-brand"><span>◈</span> revio</div>
          <span className="revio-period">LAST 30 DAYS⌄</span>
        </div>

        <div className="revio-dashboard">
          <div className="revio-overview">
            <div>
              <small>REPUTATION OVERVIEW</small>
              <h3>Your brand, in focus.</h3>
            </div>
            <span className="revio-live">● LIVE MONITORING</span>
          </div>

          <div className="revio-score-row">
            <div className="revio-score-card">
              <small>OVERALL SENTIMENT SCORE</small>
              <strong>94<span>/100</span></strong>
              <div className="revio-score-track"><i /></div>
              <p>↗ Strong brand sentiment</p>
            </div>

            <div className="revio-rating-card">
              <small>AVERAGE RATING</small>
              <strong>4.8 <span>★</span></strong>
              <p>Across connected platforms</p>
              <div className="revio-rating-dots">★★★★★</div>
            </div>
          </div>

          <div className="revio-reviews">
            <div className="revio-reviews-heading">
              <strong>Recent reviews</strong>
              <span>View all ↗</span>
            </div>
            {[
              ["G", "Google review", "Positive sentiment", "AI response ready"],
              ["F", "Facebook review", "Neutral sentiment", "AI response ready"],
              ["G", "Google review", "Positive sentiment", "AI response ready"],
            ].map((review, index) => (
              <div className="revio-review" key={index}>
                <span className="review-platform">{review[0]}</span>
                <div>
                  <strong>{review[1]}</strong>
                  <small>{review[2]}</small>
                </div>
                <span className="review-ready">{review[3]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="revio-floating-tag">
        <span>✳</span> AI sentiment intelligence
      </div>
    </div>
  );
}

function RevioSection() {
  return (
    <section className="revio-section product-detail-section" id="revio">
      <div className="product-container">
        <div className="revio-heading-grid">
          <div>
            <SectionEyebrow light>
              <span className="eyebrow-icon">✳</span>
              AI reputation & sentiment hub
            </SectionEyebrow>

            <div className="product-name-row">
              <span className="revio-brand-mark">◈</span>
              <h2>Revio</h2>
            </div>

            <h3>
              Your reputation.
              <br />
              Intelligently managed.
            </h3>

            <p className="product-detail-description">
              Revio is an AI-first reputation engine built to automate
              customer feedback management, sync reviews across platforms,
              and protect brand prestige through intelligent sentiment
              analysis.
            </p>

            <a href="#product-demo" className="product-light-link">
              Audit Reputation Architecture <span>↗</span>
            </a>
          </div>

          <RevioDashboard />
        </div>

        <div className="revio-management">
          <div className="product-subheading">
            <div>
              <span>01 / REPUTATION MANAGEMENT</span>
              <h3>AI-driven review intelligence.</h3>
            </div>
            <p>
              Monitor positive and negative feedback across Google, social
              media, and industry sites. Deploy AI-generated professional
              responses to reviews.
            </p>
          </div>

          <div className="revio-feature-grid">
            {[
              ["▤", "Cross-Platform Sync"],
              ["✳", "AI Response Engine"],
              ["◉", "Sentiment Intelligence"],
              ["⚑", "Crisis Detection"],
            ].map(([icon, title]) => (
              <div className="revio-feature" key={title}>
                <span>{icon}</span>
                <h4>{title}</h4>
              </div>
            ))}
          </div>
        </div>

        <div className="revio-locations">
          <div>
            <span>02 / MULTI-LOCATION CONTROL</span>
            <h3>
              One brand.
              <br />
              Every location.
            </h3>
            <p>
              Centralized control for brands with multiple branches. Track
              location-wise ratings and sentiment from a single dashboard.
            </p>
          </div>

          <div className="revio-location-visual">
            <div className="location-node node-main">◈<small>BRAND</small></div>
            <div className="location-connector connector-one" />
            <div className="location-connector connector-two" />
            <div className="location-connector connector-three" />
            <div className="location-node node-one">01</div>
            <div className="location-node node-two">02</div>
            <div className="location-node node-three">03</div>
            <span className="location-caption">CONNECTED LOCATIONS</span>
          </div>
        </div>

        <div className="revio-security">
          <div className="revio-security-copy">
            <span>03 / SECURITY MODEL</span>
            <h3>Access hierarchy.</h3>
            <p>
              Structured role-based access for global admins, brand managers,
              and location-level advisors.
            </p>
          </div>

          <div className="revio-role-grid">
            <div>
              <span>⌘</span>
              <h4>Admin</h4>
              <p>System Governance</p>
            </div>
            <div>
              <span>✦</span>
              <h4>Manager</h4>
              <p>Brand Prestige</p>
            </div>
            <div>
              <span>♙</span>
              <h4>Advisor</h4>
              <p>Branch Operations</p>
            </div>
          </div>
        </div>

        <blockquote className="revio-quote">
          “Revio is the centralized ecosystem for the modern
          reputation-driven business.”
          <span>
            Improve customer satisfaction while automating the repetitive
            overhead of review management.
          </span>
        </blockquote>

        <div className="revio-pills">
          <div><strong>AI-First</strong><span>Responses</span></div>
          <div><strong>Multi-Site</strong><span>Sync</span></div>
        </div>
      </div>
    </section>
  );
}



export default function ProductSuite() {
  return (
    <>
      <ProductSuiteHero />
      <ProductIndex />
      <StudioSection />
      <TenantEaseSection />
      <RevioSection />
      <Demo/> 
    </>
  );
}