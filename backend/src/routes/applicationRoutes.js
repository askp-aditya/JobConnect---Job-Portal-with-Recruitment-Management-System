const express = require("express");
const router = express.Router();

const {
  applyToJob,
  updateApplicationStatus,
  getMyApplications,
  getApplicationsForJob
} = require("../controllers/applicationController");

const { protect, authorize } = require("../middleware/authMiddleware");

// 👤 Candidate → Apply
router.post(
  "/",
  protect,
  authorize("candidate"),
  applyToJob
);

// 🧑‍💼 Recruiter → Update status
router.put(
  "/:applicationId/status",
  protect,
  authorize("recruiter"),
  updateApplicationStatus
);

// 👤 Candidate → View own applications
router.get(
  "/my",
  protect,
  authorize("candidate"),
  getMyApplications
);

// 🧑‍💼 Recruiter → View applicants
router.get(
  "/job/:jobId",
  protect,
  authorize("recruiter"),
  getApplicationsForJob
);

module.exports = router;