import express from "express";
import Section from "../models/Section.js";
const router = express.Router();

router.get("/", async (req, res) => {
  const sections = await Section.find();
  res.json(sections);
});

export default router;
