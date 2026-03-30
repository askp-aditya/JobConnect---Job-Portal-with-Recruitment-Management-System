const express = require("express");
const router = express.Router();

const {
  createProfile,
  getMyProfile,
  updateProfile,
  deleteProfile
} = require("../controllers/profileController");

const { protect, authorize } = require("../middleware/authMiddleware");

// ================= CREATE PROFILE =================
router.post(
  "/",
  protect,
  authorize("candidate"),
  createProfile
);

// ================= GET PROFILE =================
router.get(
  "/me",
  protect,
  authorize("candidate"),
  getMyProfile
);

// ================= UPDATE PROFILE =================
router.put(
  "/",
  protect,
  authorize("candidate"),
  updateProfile
);

// ================= DELETE PROFILE =================
router.delete(
  "/",
  protect,
  authorize("candidate"),
  deleteProfile
);

module.exports = router;