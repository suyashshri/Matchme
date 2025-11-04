import type { Request, Response } from "express";
import { uploadToS3 } from "../service/resume.service";

export const uploadResume = async (req: Request, res: Response) => {
  try {
    const file = req.file as Express.Multer.File;
    if (!file) {
      res.status(400).json({ message: "No file uploaded" });
    }
    const s3Result = await uploadToS3(file);

    res.status(200).json({
      message: "Resume uploaded successfully",
      data: s3Result,
    });
  } catch (error) {
    console.log("Upload error:", error);
    res.status(500).json({ message: "Failed to upload resume" });
  }
};
