import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api/axios";

function Home() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);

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
    padding: "12px 18px",
    margin: "10px",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "14px"
  };

  const secondaryBtn = {
    ...button,
    backgroundColor: "#64748b"
  };

  const card = {
    border: "1px solid theme.border",
    borderRadius: "12px",
    padding: "20px",
    margin: "15px 0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    backgroundColor: "#fff",
    cursor: "pointer",
    transition: "0.2s"
  };

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const res = await API.get("/jobs");
        setJobs(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchJobs();
  }, []);

  return (
    <div style={{
      padding: "40px",
      backgroundColor: theme.background,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      {/* HERO SECTION */}
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{ color: theme.text, fontSize: "36px" }}>
          Welcome to Job Portal 🚀
        </h1>

        <p style={{ color: "#64748b", marginTop: "10px" }}>
          Find your dream job or hire the best talent
        </p>

        <div style={{ marginTop: "20px" }}>
          <button
            style={button}
            onClick={() => navigate("/login?role=candidate")}
          >
            Login as Candidate
          </button>

          <button
            style={secondaryBtn}
            onClick={() => navigate("/login?role=recruiter")}
          >
            Login as Recruiter
          </button>
        </div>
      </div>

      {/* JOB LIST */}
      <h2 style={{ color: theme.text }}>Available Jobs</h2>

      {jobs.length === 0 ? (
        <p>No jobs available</p>
      ) : (
        jobs.map((job) => (
          <div
            key={job._id}
            style={card}
            onClick={() => navigate("/login")}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.02)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <h3>{job.title}</h3>
            <p style={{ color: "#555" }}>{job.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Home;