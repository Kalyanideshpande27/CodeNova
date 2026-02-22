import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

// Routes (import later when ready)
import userRoutes from "./routes/users.js";
import sectionRoutes from "./routes/sections.js";
import itemsRoutes from "./routes/items.js";
import quizRoutes from "./routes/quizzes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/users", userRoutes);
app.use("/api/sections", sectionRoutes);
app.use("/api/items", itemsRoutes);
app.use("/api/quizzes", quizRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
