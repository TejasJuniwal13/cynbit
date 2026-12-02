
"use client";

import {
  caseStudyCategories,
  type CaseStudyCategory,
} from "../caseStudyData";

type CaseStudyFiltersProps = {
  activeCategory: "All Success Stories" | CaseStudyCategory;
  onCategoryChange: (
    category: "All Success Stories" | CaseStudyCategory
  ) => void;
};

export default function CaseStudyFilters({
  activeCategory,
  onCategoryChange,
}: CaseStudyFiltersProps) {
  return (
    <div className="case-study-filters">
      <div className="case-study-filters-label">
        <span className="case-study-filters-dot" />
        FILTER PROJECTS
      </div>

      <div className="case-study-filter-options">
        {caseStudyCategories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              className={`case-study-filter ${
                isActive ? "active" : ""
              }`}
              onClick={() => onCategoryChange(category)}
              aria-pressed={isActive}
            >
              {category}
              {isActive && (
                <span className="case-study-filter-indicator">
                  ↗
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
