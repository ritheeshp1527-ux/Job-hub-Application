import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function JobDetails({ job, onApply, onEdit }) {
  const { role } = useAuth();
  if (!job) {
    return (
      <div className="details-empty">
        <p>Select a job to see details</p>
      </div>
    );
  }

  return (
    <div className="details">
      <h2 className="details-title">{job.title}</h2>
      <div className="details-company">{job.company} • {job.location}</div>

      <div className="salary-card">
        <div className="salary-amount">{job.salary || "$100k - $150k"}</div>
        <div className="salary-sub">per year</div>
      </div>

      <section>
        <h4>Job Description</h4>
        <p className="desc">{job.description}</p>
      </section>

      <section>
        <h4>Requirements</h4>
        <ul className="bullets">
          <li>Strong experience in relevant technologies</li>
          <li>Good communication and team collaboration</li>
          <li>Relevant domain or product experience</li>
        </ul>
      </section>

      <section>
        <h4>Benefits</h4>
        <ul className="bullets">
          <li>Competitive salary and equity</li>
          <li>Health and wellness benefits</li>
          <li>Flexible time off</li>
        </ul>
      </section>

      <div style={{ marginTop: 12 }}>
        {role === "seeker" && <button className="btn primary block" onClick={() => onApply(job)}>Apply for this Position</button>}
        {role === "recruiter" && <button className="btn block" onClick={() => onEdit(job)}>Edit Job</button>}
      </div>
    </div>
  );
}
