import React from "react";
import { useAuth } from "../contexts/AuthContext";

export default function Header({ onAddClick, totalJobs }) {
  const { role, switchRole } = useAuth();

  return (
    <div className="topbar">
      <div className="brand">
        <strong>JobHub</strong>
      </div>

      <div className="topbar-right">
        <div className="jobs-count">{totalJobs} jobs found</div>

        <label className="role-select">
          <select value={role} onChange={(e) => switchRole(e.target.value)}>
            <option value="seeker">Job Seeker</option>
            <option value="recruiter">Recruiter</option>
          </select>
        </label>

        {role === "recruiter" && (
          <button className="btn primary" onClick={onAddClick}>
            Post a Job
          </button>
        )}
      </div>
    </div>
  );
}
