import { Router } from "express";
import {
  create,
  list,
  remove,
  update,
} from "../controllers/categoryController.js";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { category } from "../validators/schemas.js";
const router = Router();
router.use(authenticate);
router.get("/", list);
router.post("/", validate(category), create);
router.put("/:id", validate(category), update);
router.delete("/:id", remove);
export default router;
