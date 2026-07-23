import { Router } from "express";
import {
  changePassword,
  getProfile,
  updateProfile,
  uploadAvatar,
} from "../controllers/profileController.js";
import { authenticate } from "../middleware/auth.js";
import { imageUpload } from "../middleware/upload.js";
const router = Router();
router.use(authenticate);
router.get("/", getProfile);
router.put("/", updateProfile);
router.patch("/password", changePassword);
router.post("/password", changePassword);
router.post("/avatar", imageUpload.single("image"), uploadAvatar);
export default router;
