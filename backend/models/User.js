import mongoose from "mongoose";

const quizAttemptSchema = new mongoose.Schema({
  section: String,
  item: String,
  level: String,
  score: Number,
  completed: { type: Boolean, default: false },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  college: String,
  branch: String,
  year: String,
  joined: { type: Date, default: Date.now },
  quizAttempts: [quizAttemptSchema],
});

export default mongoose.model("User", userSchema);
