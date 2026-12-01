
"use client";

import { useState } from "react";
import type { Job } from "./JobData";
import ApplicationModal from "./ApplicationModal";

type JobCardProps = {
  job: Job;
};

export default function JobCard({ job }: JobCardProps) {
  const [expanded, setExpanded] = useState(false);
  const [showApplication, setShowApplication] = useState(false);

  const applicationSubject = encodeURIComponent(
    `Application — ${job.title}`
  );

  const applicationBody = encodeURIComponent(
    `Hello Cynbit Team,\n\nI am interested in applying for the ${job.title} position.\n\nName:\nPortfolio / LinkedIn:\nResume link:\n\nThank you.`
  );

  const applicationLink =
    `mailto:opportunities@cynbit.in?subject=${applicationSubject}&body=${applicationBody}`;

  return (
    <article className={`job-card ${expanded ? "job-card-expanded" : ""}`}>
      <div className="job-card-main">
        <div className="job-card-info">
          <div className="job-card-meta">
            <span className="job-team">{job.team}</span>
            <span className="job-type">{job.type}</span>
          </div>

          <h3>{job.title}</h3>

          <div className="job-card-details">
            <span>⌖ {job.location}</span>
            <span>◷ {job.experience}</span>
          </div>
        </div>

        <button
          type="button"
          className="job-details-button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? "Close details" : "View details"}
          <span>{expanded ? "−" : "↗"}</span>
        </button>
      </div>

      {expanded && (
        <div className="job-expanded-content">
          <p className="job-description">{job.description}</p>

          <div className="job-requirements-grid">
            <div>
              <h4>What you'll work on</h4>
              <ul>
                {job.responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div>
              <h4>What we're looking for</h4>
              <ul>
                {job.requirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <button
            type="button"
            className="job-apply-button"
            onClick={() => setShowApplication(true)}
          >
            Apply for this role <span>↗</span>
          </button>

          {showApplication && (
            <ApplicationModal
              jobTitle={job.title}
              onClose={() => setShowApplication(false)}
            />
          )}
        </div>
      )}
    </article>
  );
}
