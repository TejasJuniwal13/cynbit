import Link from "next/link";
import { notFound } from "next/navigation";

import Navbar from "@/components/home/Navbar";
import Footer from "@/components/home/Footer";
import { caseStudies } from "@/components/work/caseStudyData";

import "@/components/work/work.css";

export const instant = false;

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CaseStudyPage({
  params,
}: CaseStudyPageProps) {
  const { slug } = await params;

  const study = caseStudies.find(
    (item) => item.slug === slug
  );

  if (!study) {
    notFound();
  }

  const relatedStudies = caseStudies
    .filter(
      (item) =>
        item.category === study.category &&
        item.slug !== study.slug
    )
    .slice(0, 3);

  return (
    <>
      <Navbar />

      <main className="work-page case-study-detail-page">
        {/* Hero */}
        <section className="case-detail-hero">
          <div className="case-detail-grid" />

          <div className="case-detail-container">
            <Link
              href="/work"
              className="case-detail-back"
            >
              <span>←</span>
              BACK TO OUR WORK
            </Link>

            <div className="case-detail-hero-content">
              <div className="case-detail-eyebrow">
                <span />
                CASE STUDY / {study.category.toUpperCase()}
              </div>

              <span className="case-detail-client">
                {study.client}
              </span>

              <h1>{study.title}</h1>

              <p>{study.description}</p>
            </div>

            <div className="case-detail-meta">
              <div>
                <span>CLIENT</span>
                <strong>{study.client}</strong>
              </div>

              <div>
                <span>PROJECT CATEGORY</span>
                <strong>{study.category}</strong>
              </div>

              <div>
                <span>PROJECT TYPE</span>
                <strong>Digital Engineering</strong>
              </div>
            </div>
          </div>
        </section>

        {/* Project Overview */}
        <section className="case-detail-overview">
          <div className="case-detail-container">
            <div className="case-detail-section-label">
              <span>01</span>
              PROJECT OVERVIEW
            </div>

            <div className="case-detail-overview-grid">
              <h2>
                Understanding
                <br />
                the <span>project.</span>
              </h2>

              <div className="case-detail-overview-content">
                <p>{study.description}</p>

                <p>
                  This project is part of Cynbit's work across
                  software development, cloud strategy, and
                  digital innovation. The focus is on translating
                  business requirements into thoughtful,
                  scalable technology solutions.
                </p>

                <div className="case-detail-category-tag">
                  <span />
                  {study.category}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Project information */}
        <section className="case-detail-information">
          <div className="case-detail-container">
            <div className="case-detail-information-heading">
              <div className="case-detail-section-label">
                <span>02</span>
                PROJECT DETAILS
              </div>

              <h2>
                Technology with
                <br />
                <span>purpose.</span>
              </h2>

              <p>
                Every successful digital solution starts with
                understanding the problem, defining the right
                approach, and aligning technology with business
                objectives.
              </p>
            </div>

            <div className="case-detail-information-card">
              <div className="case-detail-information-icon">
                {study.client.charAt(0)}
              </div>

              <div>
                <span>PROJECT / {study.client.toUpperCase()}</span>
                <h3>{study.title}</h3>
                <p>{study.description}</p>
              </div>

              <span className="case-detail-information-arrow">
                ↗
              </span>
            </div>
          </div>
        </section>

        {/* Related projects */}
        {relatedStudies.length > 0 && (
          <section className="case-detail-related">
            <div className="case-detail-container">
              <div className="case-detail-related-heading">
                <div>
                  <div className="case-detail-section-label">
                    <span>03</span>
                    EXPLORE MORE
                  </div>

                  <h2>
                    Related <span>projects.</span>
                  </h2>
                </div>

                <Link href="/work">
                  View all projects <span>↗</span>
                </Link>
              </div>

              <div className="case-detail-related-grid">
                {relatedStudies.map((related, index) => (
                  <Link
                    href={`/work/${related.slug}`}
                    className="case-detail-related-card"
                    key={related.slug}
                  >
                    <div className="case-detail-related-top">
                      <span>
                        PROJECT /{" "}
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span>↗</span>
                    </div>

                    <span className="case-detail-related-client">
                      {related.client}
                    </span>

                    <h3>{related.title}</h3>

                    <span className="case-detail-related-category">
                      {related.category}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="case-detail-cta">
          <div className="case-detail-container">
            <span>HAVE A SIMILAR CHALLENGE?</span>

            <h2>
              Let's build something
              <br />
              <span>meaningful.</span>
            </h2>

            <p>
              Tell us about your idea. Our team is ready to
              explore the right technology for your business.
            </p>

            <Link href="/contact">
              Discuss your project <span>↗</span>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
