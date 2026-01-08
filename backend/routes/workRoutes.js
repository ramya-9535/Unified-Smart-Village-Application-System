import express from "express";
import { postWork, getWorks, getMyJobs } from "../controllers/workController.js";
import {applyForWork} from "../controllers/applicationController.js"
import { authMiddleware } from "../middleware/auth.js";
import {restrictionMiddleware} from "../middleware/restrictionCheck.js"

const router = express.Router();


router.post("/post", authMiddleware, restrictionMiddleware, postWork);

router.get("/all", getWorks);


router.get("/myjobs", authMiddleware, restrictionMiddleware, getMyJobs);


router.post("/apply", authMiddleware, restrictionMiddleware, applyForWork);

export default router;
