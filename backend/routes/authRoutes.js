import express from "express";
import { signup, login, updateProfile, getAppliedJobs } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/auth.js";
import {restrictionMiddleware} from "../middleware/restrictionCheck.js"


const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.put("/users/:id", authMiddleware, updateProfile); 
router.get("/users/applied-jobs", authMiddleware, getAppliedJobs); 

export default router;
