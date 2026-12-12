import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  listGoals,
  addGoal,
  removeGoal,
} from "../controllers/goalController.js";

const router = Router();

router.use(protect);
router.get("/", listGoals);
router.post("/", addGoal);
router.delete("/:id", removeGoal);

export default router;
