
"use client";

import { useMemo, useState } from "react";

import {
  caseStudies,
  type CaseStudyCategory,
} from "../caseStudyData";

import CaseStudyFilters from "./CaseStudyFilters";
import CaseStudyGrid from "./CaseStudyGrid";

type ActiveCategory = "All Success Stories" | CaseStudyCategory;

export default function CaseStudiesSection() {
  const [activeCategory, setActiveCategory] =
    useState<ActiveCategory>("All Success Stories");

  const filteredStudies = useMemo(() => {
    if (activeCategory === "All Success Stories") {
      return caseStudies;
    }

    return caseStudies.filter(
      (study) => study.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section className="case-studies-section" id="case-studies">
      <div className="case-studies-container">
        <div className="case-studies-heading">
          <div className="case-studies-heading-left">
            <div className="case-studies-eyebrow">
              <span className="case-studies-eyebrow-line" />
              OUR PORTFOLIO
              <span>/</span>
              SUCCESS STORIES
            </div>

            <h2>
              Engineering ideas.
              <br />
              <span>Delivering impact.</span>
            </h2>

            <p>
              Discover how we approach complex business challenges
              through intelligent engineering, thoughtful design,
              and scalable digital solutions.
            </p>
          </div>

          <div className="case-studies-count">
            <span className="case-studies-count-number">
              {String(filteredStudies.length).padStart(2, "0")}
            </span>
            <span className="case-studies-count-label">
              PROJECTS DISPLAYED
            </span>
          </div>
        </div>

        <CaseStudyFilters
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        <CaseStudyGrid studies={filteredStudies} />

        <div className="case-studies-bottom">
          <span>
            SHOWING {filteredStudies.length} OF {caseStudies.length} PROJECTS
          </span>

          <span className="case-studies-bottom-line" />

          <span>BUILT WITH PURPOSE. ENGINEERED TO SCALE.</span>
        </div>
      </div>
    </section>
  );
}
