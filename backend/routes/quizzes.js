import express from "express";
import mongoose from "mongoose";
import Quiz from "../models/Quiz.js";

const router = express.Router();

router.get("/:itemId", async (req, res) => {
  try {
    const { itemId } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(itemId)) {
      return res.status(400).json({ message: "Invalid item ID" });
    }

    // ✅ Convert to ObjectId (IMPORTANT)
    const quiz = await Quiz.findOne({
      itemId: new mongoose.Types.ObjectId(itemId),
    });

    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;