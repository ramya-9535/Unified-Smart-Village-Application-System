import express from "express";
import { addRating } from "../controllers/ratingController.js";
import {authMiddleware} from "../middleware/auth.js"; // ✅ default import

const router = express.Router();


router.post("/:labourId", authMiddleware, addRating);

export default router;
