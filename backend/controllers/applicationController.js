import Application from "../models/Application.js";
import Work from "../models/Work.js";
import User from "../models/User.js";

export const applyForWork = async (req, res) => {
  try {
    const { workId, userId, firstName, lastName, village, city, phone, email } = req.body;
    if (!workId || !userId) return res.status(400).json({ error: "Missing required fields" });

    // Check if user is restricted
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    if (user.isRestricted && user.restrictedUntil && new Date(user.restrictedUntil) > new Date()) {
      return res.status(403).json({
        error: `You are restricted until ${new Date(user.restrictedUntil).toDateString()}. Cannot apply for jobs.`
      });
    }

    const existingApp = await Application.findOne({ workId, userId });
    if (existingApp) return res.status(400).json({ error: "Already applied" });

    const newApp = new Application({ workId, userId, firstName, lastName, village, city, phone, email });
    await newApp.save();

    const work = await Work.findById(workId);
    if (!work) return res.status(404).json({ error: "Work not found" });

    if (work.workersNeeded > 0) {
      work.workersNeeded -= 1;
      work.appliedUsers = work.appliedUsers || [];
      if (!work.appliedUsers.includes(userId)) work.appliedUsers.push(userId);
      await work.save();
    }

    res.json({ message: "Application submitted successfully!", work });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
