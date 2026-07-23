import { Router } from "express";
import {
  create,
  favorites,
  getOne,
  list,
  remove,
  search,
  toggleFavorite,
  update,
  uploadImage,
} from "../controllers/contactController.js";
import {
  importContacts,
  exportContacts,
} from "../controllers/transferController.js";
import { authenticate } from "../middleware/auth.js";
import { csvUpload, imageUpload } from "../middleware/upload.js";
import { validate } from "../middleware/validate.js";
import { contact } from "../validators/schemas.js";
const router = Router();
router.use(authenticate);
router.get("/", list);
router.post("/", validate(contact), create);
router.get("/search", search);
router.get("/favorites", favorites);
router.post("/import", csvUpload.single("file"), importContacts);
router.post("/import/csv", csvUpload.single("file"), importContacts);
router.get("/export", exportContacts);
router.get("/export/csv", exportContacts);
router.get("/:id", getOne);
router.put("/:id", validate(contact), update);
router.delete("/:id", remove);
router.patch("/:id/favorite", toggleFavorite);
router.post("/:id/image", imageUpload.single("image"), uploadImage);
export default router;
