import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import Recruiter from "./pages/Recruiter";
import Profile from "./pages/Profile";
import MyApplications from "./pages/MyApplications";
import SavedJobs from "./pages/SavedJobs"; // ⭐ NEW

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>

        {/* 🌐 PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 👤 CANDIDATE ROUTES */}
        <Route
          path="/jobs"
          element={
            <ProtectedRoute allowedRole="candidate">
              <Jobs />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute allowedRole="candidate">
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-applications"
          element={
            <ProtectedRoute allowedRole="candidate">
              <MyApplications />
            </ProtectedRoute>
          }
        />

        {/* ⭐ NEW SAVED JOBS ROUTE */}
        <Route
          path="/saved-jobs"
          element={
            <ProtectedRoute allowedRole="candidate">
              <SavedJobs />
            </ProtectedRoute>
          }
        />

        {/* 🧑‍💼 RECRUITER ROUTE */}
        <Route
          path="/recruiter"
          element={
            <ProtectedRoute allowedRole="recruiter">
              <Recruiter />
            </ProtectedRoute>
          }
        />

        {/* ❌ FALLBACK */}
        <Route path="*" element={<h2>Page Not Found</h2>} />

      </Routes>
    </Router>
  );
}

export default App;