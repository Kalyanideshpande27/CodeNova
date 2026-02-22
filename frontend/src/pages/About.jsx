import React from "react";
import { motion } from "framer-motion";

import Footer from "../components/Footer";

const fadeLeft = {
  hidden: { opacity: 0, x: -80 },
  visible: { opacity: 1, x: 0 },
};

const fadeRight = {
  hidden: { opacity: 0, x: 80 },
  visible: { opacity: 1, x: 0 },
};

function About() {
  return (
    <div className="bg-black text-gray-200 overflow-hidden">
     
      {/* ================= HERO ================= */}
      <section className="min-h-150 flex flex-col justify-center items-center text-center px-6 relative">

        {/* Background Glow */}
        <div className="absolute w-96 h-40 bg-green-500/20 blur-3xl rounded-full top-1/4"></div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold text-white leading-tight z-10"
        >
          We don’t just teach code.
          <br />
          <span className="text-green-500">We build clarity.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="mt-8 text-gray-400 text-lg max-w-2xl z-10"
        >
          CodeNova is designed to guide Computer Science students
          from confusion to confidence.
        </motion.p>
      </section>

      {/* ================= SECTION 1 ================= */}
     <section className="py-0 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center ml-10">

        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            The Problem
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            Engineering students are overwhelmed. One topic leads to five YouTube videos.
            One concept sends them searching through random PDFs. Notes are scattered,
            playlists are incomplete, and every resource explains things differently.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            There’s no structured roadmap. No clear starting point. No clear end goal.
            Just endless tabs, bookmarks, and confusion.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            Students don’t struggle because they’re incapable — they struggle because
            their learning path is fragmented. Without guidance, even the most motivated
            student feels lost.
          </p>


        </motion.div>

        <motion.img
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          src="/problem.png"
          alt="Problem Illustration"
          className="w-full max-w-md mx-auto h-150 width-100"
        />
      </section>

      {/* ================= SECTION 2 (REVERSED) ================= */}
     <section className="py-0 px-6 bg-gray-950 grid md:grid-cols-2 gap-16 items-center">

        <motion.img
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          src="/solution.png"
          alt="Solution Illustration"
          className="w-full max-w-md mx-auto h-150"
        />

        <motion.div
          variants={fadeRight}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold text-white mb-6">
            The Solution
          </h2>
          <p className="text-gray-400 text-lg leading-relaxed">
            CodeNova replaces chaos with clarity.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            Programming, Core Subjects, DSA, and Interview Prep are no longer
            separate struggles — they become part of one connected journey.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            Instead of asking “What should I study next?” students follow
            a structured roadmap that guides them from semester fundamentals
            to real interview confidence.
          </p>

          <p className="text-gray-400 text-lg leading-relaxed mt-6">
            Learning becomes focused. Progress becomes measurable.
            Confidence becomes natural.
          </p>

        </motion.div>
      </section>

      {/* ================= FLOATING CARDS ================= */}
     <section className="py-20 px-6 relative text-center">

  {/* Section Heading */}
  <div className="mb-16">
    <h2 className="text-4xl md:text-5xl font-bold text-white">
      Three Pillars of <span className="text-green-500">CodeNova</span>
    </h2>
    <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
      A structured system designed to transform beginners into confident,
      placement-ready engineers.
    </p>
  </div>

  {/* Floating Cards */}
  <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
    {[
      "Structured Learning",
      "Industry Focused",
      "Placement Ready"
    ].map((item, index) => (
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.2, duration: 0.6 }}
        className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:-translate-y-4 hover:border-green-500 transition duration-300"
      >
        <h3 className="text-xl font-semibold text-green-500 mb-3">
          {item}
        </h3>
        <p className="text-gray-400 text-sm">
          Carefully designed roadmap that helps you grow
          semester by semester.
        </p>
      </motion.div>
    ))}
  </div>

</section>


      {/* ================= FINAL STATEMENT ================= */}
      <section className="py-20 text-center px-6 ">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white"
        >
          This is where confusion ends.
          <br />
          <span className="text-green-500">And direction begins.</span>
        </motion.h2>
      </section>
      <Footer />
    </div>
  );
}

export default About;
