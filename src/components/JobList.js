import React from "react";
import JobCard from "./JobCard";

export default function JobList({ jobs, onView, onEdit, onDelete, onApply }) {
  if (!jobs.length) return <div className="empty">No jobs found</div>;
  return (
    <div className="job-list">
      {jobs.map((j) => (
        <JobCard
          key={j.id}
          job={j}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          onApply={onApply}
        />
      ))}
    </div>
  );
}
