
"use client";

type JobFiltersProps = {
  category: string;
  setCategory: (value: string) => void;
  type: string;
  setType: (value: string) => void;
  search: string;
  setSearch: (value: string) => void;
};

const categories = ["All", "Engineering", "Business", "Marketing"];
const types = ["All", "Internship", "Full-time"];

export default function JobFilters({
  category,
  setCategory,
  type,
  setType,
  search,
  setSearch,
}: JobFiltersProps) {
  return (
    <div className="job-filters">
      <div className="job-search">
        <span>⌕</span>
        <input
          type="search"
          placeholder="Search by role or keyword..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="job-filter-group">
        <span className="job-filter-label">DEPARTMENT</span>

        <div className="job-filter-options">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="job-filter-group">
        <span className="job-filter-label">EMPLOYMENT TYPE</span>

        <div className="job-filter-options">
          {types.map((item) => (
            <button
              type="button"
              key={item}
              className={type === item ? "active" : ""}
              onClick={() => setType(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
