import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import Application from "../models/Application.js";
import Work from "../models/Work.js"; // make sure the filename matches

// -------------------- Signup --------------------
export const signup = async (req, res) => {
  try {
    const { firstName, lastName, village, city, phone, email, password } = req.body;

    if (!firstName || !lastName || !village || !city || !phone || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!/^[0-9]{10}$/.test(phone)) {
      return res.status(400).json({ message: "Invalid phone number. Must be 10 digits." });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ firstName, lastName, village, city, phone, email, password: hashedPassword });

    await newUser.save();
    res.json({ message: "✅ Account created successfully" });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error during signup" });
  }
};

// -------------------- Login --------------------
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

   const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });


    res.json({
      message: "✅ Login successful",
      token,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        village: user.village,
        city: user.city,
        phone: user.phone,
        email: user.email,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error during login" });
  }
};


// -------------------- Update Profile --------------------
export const updateProfile = async (req, res) => {
  try {
    const userId = req.params.id;
    const { firstName, lastName, village, city, phone, email } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { firstName, lastName, village, city, phone, email },
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    await Work.updateMany(
      { "user.id": userId },
      {
        $set: {
          "user.firstName": firstName,
          "user.lastName": lastName,
          "user.village": village,
          "user.city": city,
          "user.phone": phone,
          "user.email": email,
        },
      }
    );

    await Application.updateMany(
      { userId },
      {
        $set: { firstName, lastName, village, city, phone, email },
      }
    );

    res.json({
      message: "✅ Profile updated successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: "Server error during profile update" });
  }
};


// -------------------- Get Applied Jobs --------------------
export const getAppliedJobs = async (req, res) => {
  try {
    const userId = req.user?.id; 
    if (!userId) return res.status(401).json({ message: "Unauthorized" });

   
    const applications = await Application.find({ userId }).populate({
      path: "workId",
      populate: {
        path: "user", 
        model: "User",
        select: "firstName lastName village city phone", // info you want to show
      },
    });

    const formattedJobs = applications.map((app) => {
      const work = app.workId;
      const poster = work?.user;

      return {
        jobId: work?._id || null,
        typeOfWork: work?.typeOfWork || "",
        workersNeeded: work?.workersNeeded || "",
        workDate: work?.workDate || "",
        lastDate: work?.lastDate || "",
        postedBy: poster
          ? {
              name: `${poster.firstName} ${poster.lastName}`,
              village: poster.village,
              city: poster.city,
              phone: poster.phone,
            }
          : {},
      };
    });

    res.json(formattedJobs);
  } catch (err) {
    console.error("Error fetching applied jobs:", err);
    res.status(500).json({ message: "Server error fetching applied jobs" });
  }
};
