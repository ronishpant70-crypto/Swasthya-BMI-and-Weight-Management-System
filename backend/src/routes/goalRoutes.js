import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  listGoals,
  addGoal,
  editGoal,
  removeGoal,
} from "../controllers/goalController.js";

const router = Router();

router.use(protect);
router.get("/", listGoals);
router.post("/", addGoal);
router.put("/:id", editGoal);
router.delete("/:id", removeGoal);

export default router;
