import Quiz from "../models/Quiz.js";

// Get quizzes for an item
export const getQuizzes = async (req, res) => {
  const { itemId } = req.params;

  try {
    const quiz = await Quiz.findOne({ itemId: itemId });

    if (!quiz) {
      return res.status(404).json({ message: "No quiz found" });
    }

    res.json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new quiz
export const addQuiz = async (req, res) => {
  try {
    const quiz = new Quiz(req.body);
    await quiz.save();
    res.status(201).json(quiz);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};