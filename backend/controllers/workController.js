import Work from "../models/Work.js";
import User from "../models/User.js";
import jwt from "jsonwebtoken";

// ------------------- POST WORK -------------------
export const postWork = async (req, res) => {
  try {
    const { typeOfWork, workersNeeded, lastDate, workDate } = req.body;

    if (!typeOfWork || !workersNeeded || !lastDate || !workDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastDateObj = new Date(lastDate);
    const workDateObj = new Date(workDate);

    if (lastDateObj < today || workDateObj < today) {
      return res.status(400).json({ message: "❌ Dates cannot be before today" });
    }

    if (workDateObj <= lastDateObj) {
      return res.status(400).json({ message: "❌ Work date must be after last date" });
    }

    const maxWorkDate = new Date(lastDateObj);
    maxWorkDate.setDate(maxWorkDate.getDate() + 21);
    if (workDateObj > maxWorkDate) {
      return res.status(400).json({ message: "❌ Work date must be within 3 weeks of last date" });
    }

    // Get user from JWT token
    let fullUser;
    if (req.headers.authorization) {
      try {
        const token = req.headers.authorization.split(" ")[1];
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        fullUser = await User.findById(decoded.id);
      } catch (err) {
        return res.status(401).json({ message: "Invalid or missing token" });
      }
    }

    if (!fullUser) return res.status(404).json({ message: "User not found" });

    // Restriction check
    if (fullUser.isRestricted && fullUser.restrictedUntil && new Date(fullUser.restrictedUntil) > new Date()) {
      return res.status(403).json({
        message: `You are restricted until ${new Date(fullUser.restrictedUntil).toDateString()}. Cannot post jobs.`
      });
    }

    const newWork = new Work({
      typeOfWork,
      workersNeeded,
      lastDate,
      workDate,
      user: {
        id: fullUser._id,
        firstName: fullUser.firstName,
        lastName: fullUser.lastName,
        village: fullUser.village,
        city: fullUser.city,
        phone: fullUser.phone,
        email: fullUser.email,
      },
    });

    await newWork.save();
    res.json({ message: "✅ Work posted successfully", work: newWork });
  } catch (err) {
    console.error("Error posting work:", err);
    res.status(500).json({ message: "Server error posting work" });
  }
};

// ------------------- GET ALL WORKS -------------------
export const getWorks = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const works = await Work.find();

   
    const validWorks = works.filter((work) => {
      const lastDate = new Date(work.lastDate);
      return lastDate >= today;
    });

    res.status(200).json(validWorks);
  } catch (err) {
    console.error("Error fetching works:", err);
    res.status(500).json({ error: "Failed to fetch works" });
  }
};

// ------------------- GET MY JOBS -------------------
export const getMyJobs = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader)
      return res.status(401).json({ message: "No token provided" });

    const token = authHeader.split(" ")[1];
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    const userId = decoded.id;

    // Fetch jobs posted by current user
    const myJobs = await Work.find({ "user.id": userId }).populate(
      "appliedUsers",
      "firstName lastName email phone village city ratings"
    );

    // Ensure each appliedUser has a ratings array
    const jobsWithRatings = myJobs.map((job) => {
      const updatedAppliedUsers = job.appliedUsers.map((user) => {
        return {
          ...user.toObject(),
          ratings: user.ratings || [],
        };
      });
      return {
        ...job.toObject(),
        appliedUsers: updatedAppliedUsers,
      };
    });

    res.json(jobsWithRatings);
  } catch (err) {
    console.error("Error fetching my jobs:", err);
    res.status(500).json({ message: "Error fetching my jobs" });
  }
};