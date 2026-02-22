import express from "express";
import {
  registerUser,
  loginUser,
  getUser,
  getMe,
  updateUser,
  addQuizAttempt,
} from "../controllers/userController.js";
import { protect } from "../middleware/auth.js";

const router = express.Router();

router.get("/me", protect, getMe);
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/:userId", protect, getUser);
router.put("/:userId", protect, updateUser);
router.post("/:userId/quiz", protect, addQuizAttempt);

export default router;
