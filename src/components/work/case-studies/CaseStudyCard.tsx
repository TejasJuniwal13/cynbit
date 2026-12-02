
import Link from "next/link";
import type { CaseStudy } from "../caseStudyData";

type CaseStudyCardProps = {
  study: CaseStudy;
  index: number;
};

export default function CaseStudyCard({
  study,
  index,
}: CaseStudyCardProps) {
  return (
    <article className="case-study-card">
      <Link
        href={`/work/${study.slug}`}
        className="case-study-card-link"
        aria-label={`Read the ${study.client} case study`}
      >
        <div className="case-study-card-visual">
          <div className="case-study-card-visual-grid" />

          <div className="case-study-card-visual-content">
            <span className="case-study-card-index">
              PROJECT / {String(index + 1).padStart(2, "0")}
            </span>

            <div className="case-study-card-visual-symbol">
              <span>{study.client.charAt(0)}</span>
            </div>

            <span className="case-study-card-visual-name">
              {study.client}
            </span>
          </div>

          <div className="case-study-card-visual-arrow">
            ↗
          </div>
        </div>

        <div className="case-study-card-content">
          <div className="case-study-card-meta">
            <span>{study.client}</span>
            <span className="case-study-category">
              {study.category}
            </span>
          </div>

          <h3>{study.title}</h3>

          <p>{study.description}</p>

          <div className="case-study-card-footer">
            <span>READ FULL STUDY</span>
            <span className="case-study-card-footer-arrow">
              ↗
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
