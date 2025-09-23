import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function JobCard({ job, onView, onEdit, onDelete, onApply }) {
  const { role } = useAuth();

  return (
    <div className="job-card">
      <div className="card-left">
        <h3 className="job-title">{job.title}</h3>
        <div className="job-meta">{job.company} • {job.location}</div>
        <div className="job-tags">
          <span className="pill">{job.type}</span>
          {job.tags && job.tags.slice(0,3).map((t, idx) => <span className="pill" key={idx}>{t}</span>)}
        </div>
      </div>

      <div className="card-right">
        <div className="salary">{job.salary || ""}</div>
        <div className="card-actions">
          <button className="btn small" onClick={() => onView(job)}>View</button>
          {role === "seeker" && <button className="btn small primary" onClick={() => onApply(job)}>Apply</button>}
          {role === "recruiter" && (
            <>
              <button className="btn small" onClick={() => onEdit(job)}>Edit</button>
              <button className="btn small danger" onClick={() => onDelete(job.id)}>Delete</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
