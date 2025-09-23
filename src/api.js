// api.js - wrapper to fetch the provided jobs API
export const JOBS_API = "https://jsonfakery.com/jobs";

export async function fetchJobsFromApi() {
  try {
    const res = await fetch(JOBS_API);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    // Normalize to an array of objects
    const arr = Array.isArray(data) ? data : data.jobs || [];
    return arr.map((j, i) => ({
      id: j.id || j._id || `job_${i}_${Math.random().toString(36).slice(2,7)}`,
      title: j.title || j.role || "Untitled Position",
      company: j.company || j.employer || "Company",
      location: j.location || j.city || "Remote",
      type: j.type || (j.jobType ? j.jobType : "Full Time"),
      salary: j.salary || j.compensation || "",
      tags: j.tags || (j.skills ? j.skills.slice(0, 4) : []),
      description: j.description || j.summary || "No description provided.",
      postedAt: j.postedAt || new Date().toISOString(),
      experience: j.experience || "Mid"
    }));
  } catch (err) {
    console.error("fetchJobsFromApi error:", err);
    return [];
  }
}
