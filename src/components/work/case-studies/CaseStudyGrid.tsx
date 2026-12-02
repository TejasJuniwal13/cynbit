
import type { CaseStudy } from "../caseStudyData";
import CaseStudyCard from "./CaseStudyCard";

type CaseStudyGridProps = {
  studies: CaseStudy[];
};

export default function CaseStudyGrid({
  studies,
}: CaseStudyGridProps) {
  if (studies.length === 0) {
    return (
      <div className="case-study-empty">
        <span>NO PROJECTS FOUND</span>
        <h3>No success stories in this category yet.</h3>
        <p>Explore another category to discover more of our work.</p>
      </div>
    );
  }

  return (
    <div className="case-study-grid">
      {studies.map((study, index) => (
        <CaseStudyCard
          key={study.slug}
          study={study}
          index={index}
        />
      ))}
    </div>
  );
}
