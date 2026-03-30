import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function MyApplications() {
  const [apps, setApps] = useState([]);
  const [notifications, setNotifications] = useState([]);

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

  const card = {
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "20px",
    margin: "20px 0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    backgroundColor: "#fff"
  };

  const getStatusColor = (status) => {
    if (status === "HIRED") return "green";
    if (status === "REJECTED") return "red";
    return "orange";
  };

  useEffect(() => {
    fetchApps();
    fetchNotifications();
  }, []);

  const fetchApps = async () => {
    const res = await API.get("/applications/my", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setApps(res.data.filter(a => a.job));
  };

  const fetchNotifications = async () => {
    const res = await API.get("/notifications", {
      headers: { Authorization: `Bearer ${token}` }
    });

    setNotifications(res.data);
  };

  const markAsRead = async (id) => {
    await API.put(`/notifications/${id}`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });

    fetchNotifications();
  };

  return (
    <div style={{
      padding: "30px",
      backgroundColor: theme.background,
      minHeight: "100vh",
      fontFamily: "Arial, sans-serif"
    }}>
      <h2 style={{ color: theme.text }}>My Applications</h2>

      {/* 🔔 NOTIFICATIONS */}
      <div style={card}>
        <h3>Notifications 🔔</h3>

        {notifications.length === 0 ? (
          <p>No notifications</p>
        ) : (
          notifications.map(n => (
            <div key={n._id} style={{
              borderBottom: "1px solid #eee",
              padding: "10px 0"
            }}>
              <p>{n.message}</p>

              {!n.read && (
                <button style={button} onClick={() => markAsRead(n._id)}>
                  Mark as read
                </button>
              )}
            </div>
          ))
        )}
      </div>

      {/* NAV */}
      <button style={secondaryBtn} onClick={() => navigate("/jobs")}>
        Back to Jobs
      </button>

      {/* APPLICATIONS */}
      {apps.length === 0 ? (
        <p style={{ marginTop: "20px" }}>No applications</p>
      ) : (
        apps.map((app) => (
          <div key={app._id} style={card}>
            <h3>{app.job.title}</h3>
            <p>{app.job.description}</p>

            <p>
              Status:{" "}
              <span style={{
                color: getStatusColor(app.status),
                fontWeight: "bold"
              }}>
                {app.status}
              </span>
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyApplications;