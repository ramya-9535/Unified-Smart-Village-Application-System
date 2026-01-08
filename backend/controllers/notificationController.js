import User from "../models/User.js";

// Get all notifications for logged-in user
export const getNotifications = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.notifications || []);
  } catch (err) {
    console.error("Error fetching notifications:", err);
    res.status(500).json({ message: "Server error while fetching notifications" });
  }
};

// Mark all notifications as read
export const markNotificationsRead = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.notifications.forEach((n) => (n.seen = true));
    await user.save();

    res.json({ message: "All notifications marked as read" });
  } catch (err) {
    console.error("Error marking notifications:", err);
    res.status(500).json({ message: "Server error while marking notifications" });
  }
};

// Mark selected notifications as seen by index
export const markNotificationsSeen = async (req, res) => {
  try {
    const { ids } = req.body; // array of notification indices
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    user.notifications.forEach((n, index) => {
      if (ids.includes(index.toString())) n.seen = true;
    });
    await user.save();

    res.json({ message: "Selected notifications marked as seen" });
  } catch (err) {
    console.error("Error marking seen notifications:", err);
    res.status(500).json({ message: "Server error while marking seen notifications" });
  }
};
