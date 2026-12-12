import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  listWeights,
  addWeight,
  removeWeight,
} from "../controllers/weightController.js";

const router = Router();

router.use(protect);
router.get("/", listWeights);
router.post("/", addWeight);
router.delete("/:id", removeWeight);

export default router;
