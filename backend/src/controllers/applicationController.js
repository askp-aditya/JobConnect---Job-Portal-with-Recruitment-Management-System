const Application = require("../models/Application");
const Job = require("../models/Job");
const Profile = require("../models/Profile");
const Notification = require("../models/Notification"); // 🔔 NEW

// ================= APPLY =================
exports.applyToJob = async (req, res) => {
  try {
    const { jobId } = req.body;

    const job = await Job.findById(jobId);

    if (!job) return res.status(404).json({ message: "Job not found" });
    if (job.status === "closed") return res.status(400).json({ message: "Job closed" });

    if (job.currentApplicants >= job.maxApplicants) {
      job.status = "closed";
      await job.save();
      return res.status(400).json({ message: "Job full" });
    }

    const existing = await Application.findOne({
      job: jobId,
      candidate: req.user.id
    });

    if (existing) return res.status(400).json({ message: "Already applied" });

    const application = await Application.create({
      job: jobId,
      candidate: req.user.id
    });

    job.currentApplicants += 1;
    if (job.currentApplicants >= job.maxApplicants) job.status = "closed";

    await job.save();

    // 🔔 NOTIFY RECRUITER
    await Notification.create({
      user: job.createdBy,
      message: "New application received for your job"
    });

    res.status(201).json({
      message: "Applied successfully",
      application
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= UPDATE STATUS =================
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { newStatus } = req.body;

    const app = await Application.findById(applicationId);

    if (!app) return res.status(404).json({ message: "Application not found" });

    const allowedTransitions = {
      APPLIED: ["SCREENING", "REJECTED"],
      SCREENING: ["SHORTLISTED", "REJECTED"],
      SHORTLISTED: ["INTERVIEW", "REJECTED"],
      INTERVIEW: ["OFFER", "REJECTED"],
      OFFER: ["HIRED", "REJECTED"],
      HIRED: [],
      REJECTED: []
    };

    if (!allowedTransitions[app.status].includes(newStatus)) {
      return res.status(400).json({
        message: `Cannot move from ${app.status} to ${newStatus}`
      });
    }

    app.status = newStatus;
    await app.save();

    // 🔔 NOTIFY CANDIDATE
    await Notification.create({
      user: app.candidate,
      message: `Your application status changed to ${newStatus}`
    });

    res.json({
      message: "Status updated",
      app
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= CANDIDATE VIEW =================
exports.getMyApplications = async (req, res) => {
  try {
    const apps = await Application.find({
      candidate: req.user.id
    })
      .populate("job", "title description")
      .sort({ createdAt: -1 });

    res.json(apps);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ================= RECRUITER VIEW =================
exports.getApplicationsForJob = async (req, res) => {
  try {
    const { jobId } = req.params;

    const job = await Job.findById(jobId);

    if (!job) return res.status(404).json({ message: "Job not found" });

    if (job.createdBy.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const apps = await Application.find({ job: jobId })
      .populate("candidate", "name email");

    const result = await Promise.all(
      apps.map(async (app) => {
        const profile = await Profile.findOne({ user: app.candidate._id });
        return { ...app.toObject(), profile };
      })
    );

    res.json(result);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};