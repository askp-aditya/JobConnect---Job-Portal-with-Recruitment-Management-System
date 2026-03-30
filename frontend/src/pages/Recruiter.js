import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Recruiter() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [maxApplicants, setMaxApplicants] = useState("");

  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [editingJobId, setEditingJobId] = useState(null);

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);

  const token = localStorage.getItem("token");
  const userId = localStorage.getItem("userId");

  const navigate = useNavigate();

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

  const dangerBtn = {
    ...button,
    backgroundColor: "#dc2626"
  };

  const secondaryBtn = {
    ...button,
    backgroundColor: "#64748b"
  };

  // ================= FETCH =================
  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs");
      setJobs(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchNotifications = async () => {
    if (!token) return;
    try {
      const res = await API.get("/notifications", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotifications(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchJobs();
    fetchNotifications();
  }, []);

  // ================= CREATE =================
  const handleCreateJob = async () => {
    try {
      await API.post(
        "/jobs",
        {
          title,
          description,
          skillsRequired: skills.split(",").map(s => s.trim()),
          experienceRequired: Number(experience),
          maxApplicants: Number(maxApplicants)
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Job created");
      resetForm();
      fetchJobs();
    } catch {
      alert("Error creating job");
    }
  };

  // ================= EDIT =================
  const handleEditJob = (job) => {
    setEditingJobId(job._id);
    setTitle(job.title);
    setDescription(job.description);
    setSkills(job.skillsRequired?.join(", "));
    setExperience(job.experienceRequired);
    setMaxApplicants(job.maxApplicants);
  };

  const handleUpdateJob = async () => {
    try {
      await API.put(
        `/jobs/${editingJobId}`,
        {
          title,
          description,
          skillsRequired: skills.split(",").map(s => s.trim()),
          experienceRequired: Number(experience),
          maxApplicants: Number(maxApplicants)
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      alert("Job updated");
      resetForm();
      fetchJobs();
    } catch {
      alert("Error updating job");
    }
  };

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setSkills("");
    setExperience("");
    setMaxApplicants("");
    setEditingJobId(null);
  };

  // ================= APPLICANTS =================
  const getApplicants = async (jobId) => {
    try {
      const res = await API.get(`/applications/job/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplicants(res.data);
    } catch (err) {
      alert(err.response?.data?.message || "Not allowed");
    }
  };

  const hideApplicants = () => setApplicants([]);

  const updateStatus = async (id, status) => {
    try {
      await API.put(
        `/applications/${id}/status`,
        { newStatus: status },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Status updated");
    } catch {
      alert("Error updating status");
    }
  };

  // ================= DELETE =================
  const handleDeleteJob = async (id) => {
    await API.delete(`/jobs/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchJobs();
  };

  const handleCloseJob = async (id) => {
    await API.put(`/jobs/${id}/close`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    fetchJobs();
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div style={{
      padding: "30px",
      backgroundColor: theme.background,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ color: theme.text }}>Recruiter Dashboard</h2>

      {/* NAV */}
      <div style={{ marginBottom: "20px" }}>
        <button style={secondaryBtn} onClick={() => setShowNotifications(!showNotifications)}>
          🔔 Notifications ({notifications.filter(n => !n.read).length})
        </button>

        <button style={secondaryBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      {showNotifications && (
        <div style={card}>
          {notifications.length === 0
            ? <p>No notifications</p>
            : notifications.map(n => <p key={n._id}>{n.message}</p>)
          }
        </div>
      )}

      {/* CREATE */}
      <div style={card}>
        <h3>{editingJobId ? "Edit Job" : "Create Job"}</h3>

        <div style={{ display: "flex", flexWrap: "wrap" }}>
          <input style={input} placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
          <input style={input} placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} />
          <input style={input} placeholder="Skills" value={skills} onChange={e => setSkills(e.target.value)} />
          <input style={input} placeholder="Experience" value={experience} onChange={e => setExperience(e.target.value)} />
          <input style={input} placeholder="Max Applicants" value={maxApplicants} onChange={e => setMaxApplicants(e.target.value)} />
        </div>

        {editingJobId ? (
          <button style={button} onClick={handleUpdateJob}>Update Job</button>
        ) : (
          <button style={button} onClick={handleCreateJob}>Create Job</button>
        )}
      </div>

      {/* JOBS */}
      <h3>Posted Jobs</h3>

      {jobs.map(job => (
        <div key={job._id} style={card}>
          <h4>{job.title}</h4>
          <p>{job.description}</p>

          {job.createdBy === userId && (
            <div>
              <button style={button} onClick={() => getApplicants(job._id)}>Applicants</button>
              <button style={secondaryBtn} onClick={() => handleEditJob(job)}>Edit</button>

              {job.status !== "closed" && (
                <button style={secondaryBtn} onClick={() => handleCloseJob(job._id)}>Close</button>
              )}

              <button style={dangerBtn} onClick={() => handleDeleteJob(job._id)}>Delete</button>
            </div>
          )}
        </div>
      ))}

      {/* APPLICANTS */}
      <h3>Applicants</h3>

      {applicants.length > 0 && (
        <button style={secondaryBtn} onClick={hideApplicants}>Hide Applicants</button>
      )}

      {applicants.map((app, i) => (
        <div key={app._id} style={card}>
          <p><b>{i + 1}. {app.candidate.name}</b></p>
          <p>{app.candidate.email}</p>

          <p style={{ fontWeight: "bold", color: getStatusColor(app.status) }}>
            {app.status}
          </p>

          {app.profile && (
            <div style={{ marginTop: "10px" }}>
              <p><b>Skills:</b> {app.profile.skills}</p>
              <p><b>Experience:</b> {app.profile.experience}</p>
              <p><b>Education:</b> {app.profile.education}</p>
            </div>
          )}

          <select style={input} onChange={(e) => updateStatus(app._id, e.target.value)}>
            <option>Change Status</option>
            <option value="SCREENING">SCREENING</option>
            <option value="SHORTLISTED">SHORTLISTED</option>
            <option value="INTERVIEW">INTERVIEW</option>
            <option value="OFFER">OFFER</option>
            <option value="HIRED">HIRED</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>
      ))}
    </div>
  );
}

// ===== STYLES =====
const card = {
  border: "1px solid #e2e8f0",
  borderRadius: "12px",
  padding: "20px",
  margin: "20px 0",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  backgroundColor: "#fff"
};

const input = {
  padding: "8px",
  margin: "5px",
  borderRadius: "6px",
  border: "1px solid #ccc",
  width: "180px"
};

const getStatusColor = (status) => {
  if (status === "HIRED") return "green";
  if (status === "REJECTED") return "red";
  return "orange";
};

export default Recruiter;