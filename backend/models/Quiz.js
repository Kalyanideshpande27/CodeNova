import mongoose from "mongoose";

const QuizSchema = new mongoose.Schema({
  itemId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "Item", 
    required: true 
  },
  questions: [
    {
      question: { type: String, required: true },
      options: [{ type: String, required: true }],
      correctIndex: { type: Number, required: true },
      difficulty: { type: String }
    }
  ]
});

export default mongoose.model("Quiz", QuizSchema);