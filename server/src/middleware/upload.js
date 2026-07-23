import multer from "multer";
import path from "path";
import crypto from "crypto";
import { env } from "../config/env.js";
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (_, file, cb) =>
    cb(
      null,
      `${crypto.randomUUID()}${path.extname(file.originalname).toLowerCase()}`,
    ),
});
export const imageUpload = multer({
  storage,
  limits: { fileSize: env.maxFileSize },
  fileFilter: (_, file, cb) =>
    cb(null, ["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)),
});
export const csvUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_, file, cb) =>
    cb(null, file.originalname.toLowerCase().endsWith(".csv")),
});
