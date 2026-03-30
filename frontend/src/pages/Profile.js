import { useState, useEffect } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [skills, setSkills] = useState("");
  const [experience, setExperience] = useState("");
  const [education, setEducation] = useState("");
  const [bio, setBio] = useState("");
  const [resume, setResume] = useState("");
  const [location, setLocation] = useState("");

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const theme = {
    primary: "#2563eb",
    background: "#f1f5f9",
    card: "#ffffff",
    text: "#1e293b",
    border: "#e2e8f0"
  };

  const input = {
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    width: "100%"
  };

  const textarea = {
    ...input,
    height: "80px"
  };

  const button = {
    backgroundColor: theme.primary,
    color: "#fff",
    border: "none",
    padding: "10px",
    borderRadius: "6px",
    cursor: "pointer",
    width: "100%",
    marginTop: "10px"
  };

  const secondaryBtn = {
    ...button,
    backgroundColor: "#64748b"
  };

  // LOAD PROFILE
  const fetchProfile = async () => {
    try {
      const res = await API.get("/profile/me", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const p = res.data;

      setSkills(p.skills?.join(", ") || "");
      setExperience(p.experience || "");
      setEducation(p.education || "");
      setBio(p.bio || "");
      setResume(p.resume || "");
      setLocation(p.location || "");

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // SAVE PROFILE
  const handleSave = async () => {
    try {
      await API.put(
        "/profile",
        {
          skills: skills.split(",").map(s => s.trim()),
          experience,
          education,
          bio,
          resume,
          location
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Profile updated");
      navigate("/jobs");

    } catch (err) {
      alert(err.response?.data?.message || "Error saving profile");
    }
  };

  return (
    <div style={{
      padding: "30px",
      backgroundColor: theme.background,
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        width: "400px",
        padding: "25px",
        borderRadius: "12px",
        backgroundColor: theme.card,
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{
          textAlign: "center",
          color: theme.text
        }}>
          My Profile
        </h2>

        <input
          style={input}
          placeholder="Skills (comma separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <input
          style={input}
          placeholder="Experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <input
          style={input}
          placeholder="Education"
          value={education}
          onChange={(e) => setEducation(e.target.value)}
        />

        <textarea
          style={textarea}
          placeholder="Bio"
          value={bio}
          onChange={(e) => setBio(e.target.value)}
        />

        <input
          style={input}
          placeholder="Resume link"
          value={resume}
          onChange={(e) => setResume(e.target.value)}
        />

        <input
          style={input}
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button style={button} onClick={handleSave}>
          Save Profile
        </button>

        <button
          style={secondaryBtn}
          onClick={() => navigate("/jobs")}
        >
          Back to Jobs
        </button>
      </div>
    </div>
  );
}

export default Profile;