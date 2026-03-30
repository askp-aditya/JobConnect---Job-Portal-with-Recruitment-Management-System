const express = require("express");
const router = express.Router();

const {
  createJob,
  getAllJobs,
  deleteJob,
  closeJob,
  updateJob   // ✅ ADD THIS
} = require("../controllers/jobController");

const { protect, authorize } = require("../middleware/authMiddleware");

// ================= CREATE =================
router.post("/", protect, authorize("recruiter"), createJob);

// ================= GET =================
router.get("/", getAllJobs);

// ================= DELETE =================
router.delete("/:jobId", protect, authorize("recruiter"), deleteJob);

// ================= CLOSE =================
router.put("/:jobId/close", protect, authorize("recruiter"), closeJob);

// ================= EDIT (NEW) =================
router.put("/:jobId", protect, authorize("recruiter"), updateJob);

module.exports = router;