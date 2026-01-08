
import dotenv from "dotenv";
dotenv.config()
import express from "express";
import cors from "cors";
import connectDB from "./db.js";
import authRoutes from "./routes/authRoutes.js";
import workRoutes from "./routes/workRoutes.js";
import applicationRoutes from "./routes/applicationRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import announcementRoutes from "./routes/announcementRoutes.js";
import ratingRoutes from "./routes/ratingRoutes.js";
import userRoutes from "./routes/userRoutes.js"; 
import notificationRoutes from "./routes/notificationRoutes.js"; 
import cropRoutes from "./routes/cropRoutes.js";



connectDB();
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api/works", workRoutes);
app.use("/api/applications", applicationRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/announcements", announcementRoutes);
app.use("/api/rating", ratingRoutes);
app.use("/api/users", userRoutes); 
app.use("/api/notifications", notificationRoutes); 

app.use("/api/crop", cropRoutes);


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
