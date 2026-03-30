const SavedJob = require("../models/SavedJob");

// ⭐ Save job
exports.saveJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    const existing = await SavedJob.findOne({
      user: req.user.id,
      job: jobId
    });

    if (existing) {
      return res.status(400).json({
        message: "Already saved"
      });
    }

    const saved = await SavedJob.create({
      user: req.user.id,
      job: jobId
    });

    res.status(201).json({
      message: "Job saved",
      saved
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ❌ Unsave job
exports.unsaveJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    await SavedJob.findOneAndDelete({
      user: req.user.id,
      job: jobId
    });

    res.status(200).json({
      message: "Job removed"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// 📄 Get saved jobs
exports.getSavedJobs = async (req, res) => {
  try {
    const saved = await SavedJob.find({
      user: req.user.id
    }).populate("job");

    res.status(200).json(saved);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};