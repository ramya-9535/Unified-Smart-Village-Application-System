import express from "express";
import {authMiddleware} from "../middleware/auth.js";
import User from "../models/User.js";
import { getAppliedJobs } from "../controllers/authController.js";

const router = express.Router();


router.get("/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .select("-password")
      .populate("ratings.from", "firstName lastName");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error("Error fetching profile:", err);
    res.status(500).json({ message: "Server error" });
  }
});


router.get("/profile/ratings", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id)
      .populate("ratings.from", "firstName lastName");

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.ratings);
  } catch (err) {
    console.error("Error fetching ratings:", err);
    res.status(500).json({ message: "Server error" });
  }
});





router.get("/profile/applied-jobs", authMiddleware, getAppliedJobs);



export default router;
