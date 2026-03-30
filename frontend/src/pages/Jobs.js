import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [appliedJobs, setAppliedJobs] = useState([]);
  const [apps, setApps] = useState([]);

  const [savedJobs, setSavedJobs] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const theme = {
    primary: "#2563eb",
    background: "#f1f5f9",
    card: "#ffffff",
    text: "#1e293b",
    border: "#e2e8f0"
  };

  const button = {
    backgroundColor: theme.primary,
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    margin: "5px",
    borderRadius: "6px",
    cursor: "pointer"
  };

  const secondaryBtn = {
    ...button,
    backgroundColor: "#64748b"
  };

  const input = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "250px"
  };

  const card = {
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    margin: "20px 0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    backgroundColor: "#fff"
  };

  // FETCH
  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await API.get("/applications/my", {
        headers: { Authorization: `Bearer ${token}` }
      });

      setApps(res.data);

      const jobIds = res.data
        .filter(app => app.job)
        .map(app => app.job._id);

      setAppliedJobs(jobIds);

    } catch (err) {
      console.log(err);
    }
  };

  const fetchSavedJobs = async () => {
    try {
      const res = await API.get("/saved-jobs", {
        headers: { Authorization: `Bearer ${token}` }
      });

      const ids = res.data
        .filter(s => s.job)
        .map(s => s.job._id);

      setSavedJobs(ids);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchApplications();
    fetchSavedJobs();
  }, []);

  // APPLY
  const handleApply = async (jobId) => {
    try {
      await API.post(
        "/applications",
        { jobId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Applied successfully");

      setAppliedJobs(prev => [...prev, jobId]);
      fetchApplications();

    } catch (err) {
      alert(err.response?.data?.message || "Error applying");
    }
  };

  // SAVE
  const toggleSaveJob = async (jobId) => {
    try {
      if (savedJobs.includes(jobId)) {
        await API.delete(`/saved-jobs/${jobId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setSavedJobs(prev => prev.filter(id => id !== jobId));

      } else {
        await API.post(
          "/saved-jobs",
          { jobId },
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setSavedJobs(prev => [...prev, jobId]);
      }

    } catch {
      alert("Error saving job");
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("userId");
    navigate("/");
  };

  const getStatusColor = (status) => {
    if (status === "HIRED") return "green";
    if (status === "REJECTED") return "red";
    return "orange";
  };

  return (
    <div style={{
      padding: "30px",
      backgroundColor: theme.background,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ color: theme.text }}>Jobs</h2>

      {/* NAV */}
      <div style={{ marginBottom: "20px" }}>
        <button style={secondaryBtn} onClick={() => navigate("/profile")}>
          My Profile
        </button>

        <button style={secondaryBtn} onClick={() => navigate("/my-applications")}>
          My Applications
        </button>

        <button style={secondaryBtn} onClick={() => navigate("/saved-jobs")}>
          Saved Jobs ⭐
        </button>

        <button style={secondaryBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* SEARCH */}
      <div style={{ marginBottom: "20px" }}>
        <input
          style={input}
          placeholder="Search jobs..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* JOBS */}
      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        jobs
          .filter((job) =>
            job.title.toLowerCase().includes(search.toLowerCase())
          )
          .map((job) => {
            const appliedApp = apps.find(
              (a) => a.job && a.job._id === job._id
            );

            return (
              <div key={job._id} style={card}>
                <h3>{job.title}</h3>
                <p>{job.description}</p>

                <button style={secondaryBtn} onClick={() => toggleSaveJob(job._id)}>
                  {savedJobs.includes(job._id) ? "Unsave ⭐" : "Save ☆"}
                </button>

                <div style={{ marginTop: "10px" }}>
                  {appliedJobs.includes(job._id) ? (
                    <div>
                      <button style={secondaryBtn} disabled>Applied</button>

                      {appliedApp && (
                        <p style={{ color: getStatusColor(appliedApp.status) }}>
                          {appliedApp.status}
                        </p>
                      )}
                    </div>
                  ) : job.status === "closed" ? (
                    <button style={secondaryBtn} disabled>Closed</button>
                  ) : (
                    <button style={button} onClick={() => handleApply(job._id)}>
                      Apply
                    </button>
                  )}
                </div>
              </div>
            );
          })
      )}
    </div>
  );
}

export default Jobs;