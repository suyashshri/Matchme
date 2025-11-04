import { Router } from "express";
import userRouter from "./user.route";
import jobRouter from "./job.route";
import resumeRouter from "./resume.route";

const router = Router();

router.use("/resume", resumeRouter);
router.use("/job", jobRouter);
router.use("/user", userRouter);

export default router;
