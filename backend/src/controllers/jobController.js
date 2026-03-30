const Job = require("../models/Job");

// ================= CREATE JOB =================
exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Job created successfully",
      job
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ================= GET JOBS =================
exports.getAllJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "open" });

    res.status(200).json(jobs);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ================= DELETE JOB =================
exports.deleteJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    if (job.createdBy.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "Not authorized to delete this job"
      });
    }

    await job.deleteOne();

    res.status(200).json({
      message: "Job deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ================= CLOSE JOB =================
exports.closeJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.createdBy.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "Not authorized to close this job"
      });
    }

    job.status = "closed";
    await job.save();

    res.status(200).json({
      message: "Job closed successfully",
      job
    });

  } catch (error) {
    console.log("CLOSE JOB ERROR:", error);
    res.status(500).json({
      message: error.message
    });
  }
};

// ================= EDIT JOB =================
exports.updateJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    if (job.createdBy.toString() !== req.user.id.toString()) {
      return res.status(403).json({
        message: "Not authorized to update this job"
      });
    }

    const {
      title,
      description,
      skillsRequired,
      experienceRequired,
      maxApplicants
    } = req.body;

    if (title) job.title = title;
    if (description) job.description = description;
    if (skillsRequired) job.skillsRequired = skillsRequired;
    if (experienceRequired !== undefined)
      job.experienceRequired = experienceRequired;
    if (maxApplicants !== undefined)
      job.maxApplicants = maxApplicants;

    await job.save();

    res.status(200).json({
      message: "Job updated successfully",
      job
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};