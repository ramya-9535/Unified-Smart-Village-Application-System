import express from "express";
import { getNotifications, markNotificationsRead, markNotificationsSeen } from "../controllers/notificationController.js";
import {authMiddleware} from "../middleware/auth.js";

const router = express.Router();


router.get("/", authMiddleware, getNotifications);


router.put("/mark-read", authMiddleware, markNotificationsRead);


router.post("/mark-seen", authMiddleware, markNotificationsSeen);

export default router;
