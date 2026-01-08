import express from "express";
import { applyForWork } from "../controllers/applicationController.js";
import {authMiddleware} from "../middleware/auth.js";

const router = express.Router();

router.post("/", authMiddleware, applyForWork);

export default router;
