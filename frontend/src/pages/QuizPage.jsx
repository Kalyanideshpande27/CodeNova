import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Lottie from "lottie-react";
import { motion } from "framer-motion";
import NovaMascot from "../components/NovaMascot";
import congratsAnimation from "../assets/success.json";
import EmptyAnimation from "../assets/empty.json"


const QuizPage = () => {
  const { itemName, itemId } = useParams();

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const [mascotState, setMascotState] = useState("idle");

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/quizzes/${itemId}`
        );
        setQuestions(res.data.questions || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuizzes();
  }, [itemId]);

  const handleOptionClick = (index) => {
    if (showAnswer) return;

    setSelected(index);
    setShowAnswer(true);

    if (index === questions[currentIndex].correctIndex) {
      setScore((prev) => prev + 1);
      setMascotState("happy");
    } else {
      setMascotState("sad");
    }

    setTimeout(() => setMascotState("idle"), 1500);
  };

  const handleNext = () => {
    setSelected(null);
    setShowAnswer(false);

    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setQuizFinished(true);
      setMascotState("celebrate");
    }
  };

  if (loading) return <p className="text-white p-6">Loading...</p>;
  
  if (questions.length === 0) return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white ">
      <div className="w-68 h-68 mb-6 -mt-60">
        <Lottie
          animationData={EmptyAnimation}
          loop
          autoplay
        />
      </div>
      <p className="text-xl text-gray-400">No quiz found</p>
      <p className="text-sm text-gray-500 mt-2">Please check back later for new quizzes</p>
    </div>
  );

  // 🎉 RESULT SCREEN
  if (quizFinished) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white relative overflow-hidden">

        {/* CONFETTI */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-indigo-400 rounded-full"
            initial={{
              top: "-10%",
              left: `${Math.random() * 100}%`,
            }}
            animate={{ top: "110%" }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
            }}
          />
        ))}

        {/* Lottie Animation */}
        <div className="w-full mb-15 -mt-27 flex justify-center items-center">
          <motion.h1
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="text-5xl font-extrabold text-center bg-gradient-to-r from-lime-400 via-green-500 to-pink-500 text-transparent bg-clip-text flex items-center"
          >
            {/* Inline Lottie replacing 🎉 */}
            <span className="w-12 h-12 mr-3">
              <Lottie
                animationData={congratsAnimation}
                loop
                autoplay
              />
            </span>
            You Crushed It!
          </motion.h1>
        </div>


        <div className="bg-gray-900 p-18 rounded-2xl text-center shadow-2xl">
          <p className="text-lg">
            Score: <span className="text-indigo-400 font-bold">{score}</span> / {questions.length}
          </p>
          <p className="text-gray-400">Accuracy: {percentage}%</p>

          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity }}
            className="text-5xl mt-4"
          >
            🏆
          </motion.div>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 px-6 py-2 bg-indigo-600 rounded-lg"
          >
            Try Again
          </button>
        </div>

        {/* MASCOT */}
        <NovaMascot state="celebrate" />
      </div>
    );
  }

  const current = questions[currentIndex];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 relative overflow-hidden">

      {/* PARTICLES */}
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="w-2 h-2 bg-white rounded-full absolute opacity-20"
          animate={{
            y: [0, -100, 0],
            x: [0, 50, 0],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
          }}
          style={{
            top: Math.random() * 100 + "%",
            left: Math.random() * 100 + "%",
          }}
        />
      ))}

      <h1 className="text-3xl font-bold mb-4">
        {itemName} Quiz
      </h1>

      {/* PROGRESS */}
      <div className="w-full max-w-xl mb-6">
        <div className="flex justify-between text-sm mb-1">
          <span>Q {currentIndex + 1}/{questions.length}</span>
          <span>Score: {score}</span>
        </div>

        <div className="bg-gray-800 h-2 rounded-full overflow-hidden">
          <motion.div
            className="bg-indigo-500 h-2"
            animate={{
              width: `${((currentIndex + 1) / questions.length) * 100}%`,
            }}
          />
        </div>
      </div>


      {/* QUESTION */}
      <motion.div
        key={currentIndex}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        className="bg-gray-900 p-6 rounded-xl w-full max-w-xl"
      >
        <h2 className="mb-4">{current.question}</h2>

        <div className="space-y-3">
          {current.options.map((opt, i) => {
            let style = "bg-gray-800 hover:bg-gray-700";

            if (showAnswer) {
              if (i === current.correctIndex) style = "bg-green-600";
              else if (i === selected) style = "bg-red-600";
            }

            return (
              <motion.div
                key={i}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOptionClick(i)}
                className={`p-3 rounded cursor-pointer ${style}`}
              >
                {opt}
              </motion.div>
            );
          })}
        </div>

        {/* FEEDBACK */}
        {showAnswer && (
          <div className="mt-4 text-center">
            {selected === current.correctIndex ? (
              <div className="text-green-400 text-xl">🎉 Correct!</div>
            ) : (
              <div className="text-red-400 text-xl">
                😢 Correct: {current.options[current.correctIndex]}
              </div>
            )}
          </div>
        )}

        {/* NEXT */}
        {showAnswer && (
          <button
            onClick={handleNext}
            className="mt-6 w-full bg-indigo-600 py-2 rounded"
          >
            Next →
          </button>
        )}
      </motion.div>

      {/* MASCOT */}
      <NovaMascot state={mascotState} />
    </div>
  );
};

export default QuizPage;
