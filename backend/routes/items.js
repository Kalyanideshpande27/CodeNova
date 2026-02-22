// routes/items.js
import express from "express";
import Item from "../models/Item.js"; // Your Items model
import { protect } from "../middleware/auth.js";

const router = express.Router();

// Get all items of a specific section
router.get("/:sectionName", protect, async (req, res) => {
  try {
    const items = await Item.find({ section: req.params.sectionName });
    if (!items || items.length === 0) return res.status(404).json({ message: "No items found" });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
