const express = require("express");
const router = express.Router();

const {
  saveJob,
  unsaveJob,
  getSavedJobs
} = require("../controllers/savedJobController");

const { protect, authorize } = require("../middleware/authMiddleware");

// ⭐ Save job
router.post("/", protect, authorize("candidate"), saveJob);

// ❌ Unsave job
router.delete("/:jobId", protect, authorize("candidate"), unsaveJob);

// 📄 Get saved jobs
router.get("/", protect, authorize("candidate"), getSavedJobs);

module.exports = router;