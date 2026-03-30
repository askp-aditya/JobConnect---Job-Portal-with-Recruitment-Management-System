const Notification = require("../models/Notification");

// 🔔 Get notifications
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.json(notifications);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 🔔 Mark as read
exports.markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    await Notification.findByIdAndUpdate(id, { read: true });

    res.json({ message: "Marked as read" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};