import { Router } from "express";
import { uploadResume } from "../controller/resume.controller";
import { authenticateUser } from "../middlewares/auth.middleware";
import { upload } from "../config/multer";

const router = Router();

router.post("upload", authenticateUser, upload.single("resume"), uploadResume);

export default router;
