import { Router } from "express";
import {
  listBmiCategories,
  listHealthTips,
  addHealthTip,
  editHealthTip,
  removeHealthTip,
} from "../controllers/wellnessController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";

const router = Router();

router.get("/bmi-categories", listBmiCategories);
router.get("/health-tips", listHealthTips);
router.post("/health-tips", protect, authorize("admin"), addHealthTip);
router.put("/health-tips/:id", protect, authorize("admin"), editHealthTip);
router.delete("/health-tips/:id", protect, authorize("admin"), removeHealthTip);

export default router;
