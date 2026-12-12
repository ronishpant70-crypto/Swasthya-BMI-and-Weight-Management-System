import { Router } from "express";
import {
  listBmiCategories,
  listHealthTips,
} from "../controllers/wellnessController.js";

const router = Router();

router.get("/bmi-categories", listBmiCategories);
router.get("/health-tips", listHealthTips);

export default router;
