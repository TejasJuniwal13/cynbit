
"use client";

import { useMemo, useState } from "react";
import { jobs } from "./JobData";
import JobFilters from "./JobFilter";
import JobCard from "./JobCard";

export default function OpeningsSection() {
  const [category, setCategory] = useState("All");
  const [type, setType] = useState("All");
  const [search, setSearch] = useState("");

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const matchesCategory =
        category === "All" || job.category === category;

      const matchesType = type === "All" || job.type === type;

      const searchText =
        `${job.title} ${job.team} ${job.category} ${job.description}`.toLowerCase();

      const matchesSearch = searchText.includes(search.toLowerCase());

      return matchesCategory && matchesType && matchesSearch;
    });
  }, [category, type, search]);

  return (
    <section className="openings-section" id="openings">
      <div className="careers-container">
        <div className="careers-section-heading openings-heading">
          <div>
            <div className="careers-eyebrow">
              <span />
              FIND YOUR PLACE
            </div>

            <h2>
              Opportunities
              <br />
              to <span>make a difference.</span>
            </h2>
          </div>

          <p>
            Whether you're starting your career or bringing years of
            experience, find an opportunity to contribute, learn and grow.
          </p>
        </div>

        <div className="openings-toolbar">
          <div>
            <span className="openings-live-dot" />
            <strong>{jobs.length} listed positions</strong>
          </div>

          <span>REMOTE / JAIPUR</span>
        </div>

        <JobFilters
          category={category}
          setCategory={setCategory}
          type={type}
          setType={setType}
          search={search}
          setSearch={setSearch}
        />

        <div className="job-results-heading">
          <span>AVAILABLE POSITIONS</span>
          <span>{filteredJobs.length} RESULTS</span>
        </div>

        <div className="job-list">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))
          ) : (
            <div className="job-empty-state">
              <span>⌕</span>
              <h3>No matching roles found.</h3>
              <p>Try a different keyword or adjust your filters.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setType("All");
                  setSearch("");
                }}
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
