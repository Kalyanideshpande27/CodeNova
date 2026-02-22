import React from "react";
import { motion } from "framer-motion";

const NovaMascot = ({ state }) => {
  const getEmoji = () => {
    switch (state) {
      case "happy":
        return "😄";
      case "sad":
        return "😢";
      case "celebrate":
        return "🎉";
      default:
        return "🤖";
    }
  };

  const getMessage = () => {
    switch (state) {
      case "happy":
        return "Nice one! 🚀";
      case "sad":
        return "Oops! Try next 💡";
      case "celebrate":
        return "You're amazing! 🏆";
      default:
        return "Let’s go!";
    }
  };

  return (
    <motion.div
      className="fixed bottom-6 right-6 z-50 flex flex-col items-center"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
    >
      {/* Message Bubble */}
      <motion.div
        key={getMessage()}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className=" text-white px-4 py-2 rounded-xl mb-2 text-sm shadow-lg"
      >
        {getMessage()}
      </motion.div>

      {/* Character */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: state === "happy" ? [0, 10, -10, 0] : 0,
          scale: state === "celebrate" ? [1, 1.3, 1] : 1,
        }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="text-5xl"
      >
        {getEmoji()}
      </motion.div>
    </motion.div>
  );
};

export default NovaMascot;