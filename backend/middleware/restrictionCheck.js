import User from "../models/User.js";

export const restrictionMiddleware = async (req, res, next) => {
  try {
    if (!req.user) return res.status(401).json({ message: "User not authenticated" });

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const now = new Date();

    if (user.restrictedUntil && user.restrictedUntil > now) {
      return res.status(403).json({
        message: `Access denied. You are restricted until ${user.restrictedUntil.toDateString()}.`,
      });
    }

    // Check restriction for other accounts with same phone
    const samePhoneRestricted = await User.findOne({
      phone: user.phone,
      _id: { $ne: user._id },
      restrictedUntil: { $gt: now },
    });

    if (samePhoneRestricted) {
      return res.status(403).json({
        message: `Access denied. Account linked to this phone number is restricted until ${samePhoneRestricted.restrictedUntil.toDateString()}.`,
      });
    }

    next();
  } catch (err) {
    console.error("Restriction middleware error:", err);
    res.status(500).json({ message: "Server error in restriction check" });
  }
};
