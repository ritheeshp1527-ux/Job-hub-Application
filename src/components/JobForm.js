import React, { useState, useEffect } from "react";

export default function JobForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState({
    title: "",
    company: "",
    location: "",
    type: "Full Time",
    salary: "",
    tags: "",
    experience: "Mid",
    description: ""
  });

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || "",
        company: initial.company || "",
        location: initial.location || "",
        type: initial.type || "Full Time",
        salary: initial.salary || "",
        tags: (initial.tags || []).join(", "),
        experience: initial.experience || "Mid",
        description: initial.description || ""
      });
    }
  }, [initial]);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    if (!form.title || !form.company) return alert("Provide Title and Company");
    const payload = {
      ...initial,
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      postedAt: initial?.postedAt || new Date().toISOString()
    };
    onSave(payload);
  }

  return (
    <div className="modal">
      <div className="modal-card">
        <h3>{initial ? "Edit Job" : "Post a Job"}</h3>
        <form onSubmit={submit} className="jobform">
          <label>Title<input name="title" value={form.title} onChange={onChange} /></label>
          <label>Company<input name="company" value={form.company} onChange={onChange} /></label>
          <label>Location<input name="location" value={form.location} onChange={onChange} /></label>
          <label>Type
            <select name="type" value={form.type} onChange={onChange}>
              <option>Full Time</option>
              <option>Part Time</option>
              <option>Contract</option>
              <option>Remote</option>
            </select>
          </label>
          <label>Salary<input name="salary" value={form.salary} onChange={onChange} /></label>
          <label>Tags (comma separated)<input name="tags" value={form.tags} onChange={onChange} /></label>
          <label>Description<textarea name="description" value={form.description} onChange={onChange} rows="5" /></label>

          <div className="form-actions">
            <button className="btn primary" type="submit">Save</button>
            <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
