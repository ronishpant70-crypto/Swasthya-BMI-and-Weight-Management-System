import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  listWeights,
  addWeight,
  editWeight,
  removeWeight,
} from "../controllers/weightController.js";

const router = Router();

router.use(protect);
router.get("/", listWeights);
router.post("/", addWeight);
router.put("/:id", editWeight);
router.delete("/:id", removeWeight);

export default router;
