import { PutObjectCommand } from "@aws-sdk/client-s3";
import { s3, S3_BUCKET_NAME } from "../config/aws";

export const uploadToS3 = async (file: Express.Multer.File) => {
  const fileKey = `resumes/${Date.now()}_${file.originalname}`;

  const command = new PutObjectCommand({
    Bucket: S3_BUCKET_NAME,
    Key: fileKey,
    Body: file.buffer,
    ContentType: file.mimetype,
  });

  await s3.send(command);

  return {
    key: fileKey,
    url: `https://${S3_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileKey}`,
  };
};
