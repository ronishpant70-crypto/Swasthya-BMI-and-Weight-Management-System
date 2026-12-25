import { Router } from "express";
import {
  getUserRecords,
  getUserRecordById,
  createUserRecord,
  updateUserRecord,
  deleteUserRecord,
} from "../controllers/userRecordController.js";
import { authorize, protect } from "../middleware/authMiddleware.js";

const router = Router();

router.use(protect);
router.get("/", getUserRecords);
router.get("/:id", getUserRecordById);
router.post("/", authorize("admin"), createUserRecord);
router.put("/:id", authorize("admin"), updateUserRecord);
router.delete("/:id", authorize("admin"), deleteUserRecord);

export default router;
