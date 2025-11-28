import express from "express";
import { getMyProfile, updateProfile, uploadPhoto, deletePhoto, upload } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/me", authMiddleware, getMyProfile);
router.put("/me", authMiddleware, updateProfile);

// photo upload + delete
router.put("/photo", authMiddleware, upload, uploadPhoto);
router.delete("/photo", authMiddleware, deletePhoto);

export default router;
