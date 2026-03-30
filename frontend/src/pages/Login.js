import { useState } from "react";
import API from "../api/axios";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const location = useLocation();

  const role =
    new URLSearchParams(location.search).get("role") || "candidate";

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

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", {
        email,
        password,
        role
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("userId", res.data.user.id);

      alert("Login successful");

      if (res.data.user.role === "recruiter") {
        navigate("/recruiter");
      } else {
        navigate("/jobs");
      }

    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data ||
        err.message ||
        "Login failed";

      alert(msg);
    }
  };

  return (
    <div style={{
      height: "100vh",
      backgroundColor: theme.background,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      fontFamily: "Arial, sans-serif"
    }}>
      <div style={{
        width: "320px",
        padding: "25px",
        borderRadius: "12px",
        backgroundColor: theme.card,
        boxShadow: "0 4px 15px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{
          textAlign: "center",
          color: theme.text
        }}>
          Login ({role})
        </h2>

        <input
          style={input}
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          style={input}
          placeholder="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={button} onClick={handleLogin}>
          Login
        </button>

        <button
          style={secondaryBtn}
          onClick={() => navigate(`/register?role=${role}`)}
        >
          New User? Register
        </button>
      </div>
    </div>
  );
}

export default Login;