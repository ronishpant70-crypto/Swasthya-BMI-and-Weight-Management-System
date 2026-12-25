import { Router } from "express";
import { deleteAvatar, updateAvatar } from "../controllers/profileController.js";
import { protect, authorize } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";

const router = Router();
router.use(protect, authorize("admin", "user"));
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;
