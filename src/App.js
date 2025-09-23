import React, { useEffect, useMemo, useState } from "react";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import Header from "./components/Header";
import SidebarFilters from "./components/SidebarFilters";
import SearchBar from "./components/SearchBar";
import JobList from "./components/JobList";
import JobDetails from "./components/JobDetails";
import JobForm from "./components/JobForm";
import ApplyModal from "./components/ApplyModal";
import { fetchJobsFromApi } from "./api";

const JOBS_KEY = "jobhub_jobs_v1";
const APPS_KEY = "jobhub_apps_v1";

function AppInner() {
  const { role } = useAuth();

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedJob, setSelectedJob] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [formInitial, setFormInitial] = useState(null);
  const [showApply, setShowApply] = useState(false);

  // search / sort
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("date_desc");

  // filters using Sets
  const [filters, setFilters] = useState({ types: new Set(), locations: new Set(), levels: new Set() });

  // load jobs (localStorage fallback)
  useEffect(() => {
    const local = localStorage.getItem(JOBS_KEY);
    if (local) {
      setJobs(JSON.parse(local));
      setLoading(false);
    } else {
      fetchJobsFromApi().then((data) => {
        setJobs(data);
        localStorage.setItem(JOBS_KEY, JSON.stringify(data));
      }).finally(() => setLoading(false));
    }
  }, []);

  function persistJobs(newJobs) {
    setJobs(newJobs);
    localStorage.setItem(JOBS_KEY, JSON.stringify(newJobs));
  }

  // filter toggle
  function onToggle(kind, value) {
    setFilters((f) => {
      const copy = { types: new Set(f.types), locations: new Set(f.locations), levels: new Set(f.levels) };
      if (kind === "type") {
        if (copy.types.has(value)) copy.types.delete(value); else copy.types.add(value);
      } else if (kind === "location") {
        if (copy.locations.has(value)) copy.locations.delete(value); else copy.locations.add(value);
      } else if (kind === "level") {
        if (copy.levels.has(value)) copy.levels.delete(value); else copy.levels.add(value);
      }
      return copy;
    });
  }

  function clearFilters() {
    setFilters({ types: new Set(), locations: new Set(), levels: new Set() });
  }

  // computed filtered jobs
  const filteredJobs = useMemo(() => {
    let list = jobs.slice();

    if (query) {
      const q = query.toLowerCase();
      list = list.filter((j) =>
        (j.title || "").toLowerCase().includes(q) ||
        (j.company || "").toLowerCase().includes(q) ||
        (j.location || "").toLowerCase().includes(q)
      );
    }

    if (filters.types.size) list = list.filter((j) => filters.types.has(j.type));
    if (filters.locations.size) list = list.filter((j) => filters.locations.has(j.location) || (j.location && Array.from(filters.locations).some(l=>j.location.includes(l))));
    if (filters.levels.size) list = list.filter((j) => filters.levels.has(j.experience));

    if (sort === "date_desc") list.sort((a,b)=> new Date(b.postedAt) - new Date(a.postedAt));
    if (sort === "date_asc") list.sort((a,b)=> new Date(a.postedAt) - new Date(b.postedAt));
    if (sort === "title_asc") list.sort((a,b)=> (a.title||"").localeCompare(b.title||""));

    return list;
  }, [jobs, query, filters, sort]);

  // Recruiter operations
  function openNewForm() {
    setFormInitial(null);
    setShowForm(true);
  }

  function saveJob(job) {
    if (job.id) {
      const updated = jobs.map((j) => j.id === job.id ? { ...j, ...job } : j);
      persistJobs(updated);
    } else {
      const newJob = { ...job, id: `job_${Date.now()}_${Math.random().toString(36).slice(2,6)}`, postedAt: new Date().toISOString() };
      persistJobs([newJob, ...jobs]);
    }
    setShowForm(false);
  }

  function editJob(job) {
    setFormInitial(job);
    setShowForm(true);
  }

  function deleteJob(id) {
    if (!window.confirm("Delete job?")) return;
    const updated = jobs.filter((j)=> j.id !== id);
    persistJobs(updated);
    if (selectedJob && selectedJob.id === id) setSelectedJob(null);
  }

  // Apply flow
  function openApply(job) {
    setSelectedJob(job);
    setShowApply(true);
  }

  function submitApplication(app) {
    const list = JSON.parse(localStorage.getItem(APPS_KEY) || "[]");
    list.push(app);
    localStorage.setItem(APPS_KEY, JSON.stringify(list));
    setShowApply(false);
    alert("Application submitted (saved locally).");
  }

  return (
    <div className="layout-root">
      <Header onAddClick={openNewForm} totalJobs={filteredJobs.length} />

      <div className="content">
        <aside className="left-col">
          <SidebarFilters filters={filters} onToggle={onToggle} onClearAll={clearFilters} />
        </aside>

        <main className="mid-col">
          <SearchBar
            query={query}
            onQuery={setQuery}
            sort={sort}
            onSort={setSort}
            onResetSort={() => setSort("date_desc")}
          />

          {loading ? <div className="loading">Loading jobs...</div> :
            <JobList jobs={filteredJobs} onView={setSelectedJob} onEdit={editJob} onDelete={deleteJob} onApply={openApply} />}
        </main>

        <aside className="right-col">
          <JobDetails job={selectedJob} onApply={openApply} onEdit={editJob} />
        </aside>
      </div>

      {showForm && <JobForm initial={formInitial} onSave={saveJob} onCancel={() => setShowForm(false)} />}
      {showApply && <ApplyModal job={selectedJob} onClose={() => setShowApply(false)} onSubmit={submitApplication} />}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
