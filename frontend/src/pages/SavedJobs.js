import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function SavedJobs() {
  const [jobs, setJobs] = useState([]);
  const token = localStorage.getItem("token");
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
    margin: "10px 5px",
    borderRadius: "6px",
    cursor: "pointer"
  };

  const secondaryBtn = {
    ...button,
    backgroundColor: "#64748b"
  };

  const card = {
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    margin: "15px 0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    backgroundColor: "#fff"
  };

  useEffect(() => {
    API.get("/saved-jobs", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(res => setJobs(res.data));
  }, []);

  return (
    <div style={{
      padding: "30px",
      backgroundColor: theme.background,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ color: theme.text }}>Saved Jobs ⭐</h2>

      {/* BACK BUTTON */}
      <button style={secondaryBtn} onClick={() => navigate("/jobs")}>
        Back to Jobs
      </button>

      {jobs.length === 0 ? (
        <p style={{ marginTop: "20px" }}>No saved jobs</p>
      ) : (
        jobs.map((s) => (
          <div key={s._id} style={card}>
            <h3>{s.job.title}</h3>
            <p style={{ color: "#555" }}>{s.job.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default SavedJobs;