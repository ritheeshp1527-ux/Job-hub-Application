import React, { useState } from "react";

export default function ApplyModal({ job, onClose, onSubmit }) {
  const [form, setForm] = useState({ name: "", email: "", resume: "" });

  function change(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    if (!form.name || !form.email) return alert("Add name & email");
    onSubmit({ ...form, jobId: job.id, jobTitle: job.title, submittedAt: new Date().toISOString() });
  }

  if (!job) return null;
  return (
    <div className="modal">
      <div className="modal-card">
        <h3>Apply to: {job.title}</h3>
        <form onSubmit={submit} className="jobform">
          <label>Name<input name="name" value={form.name} onChange={change} /></label>
          <label>Email<input name="email" value={form.email} onChange={change} /></label>
          <label>Resume (paste / link)<textarea name="resume" value={form.resume} onChange={change} rows="4" /></label>

          <div className="form-actions">
            <button className="btn primary" type="submit">Submit Application</button>
            <button type="button" className="btn ghost" onClick={onClose}>Close</button>
          </div>
        </form>
      </div>
    </div>
  );
}
