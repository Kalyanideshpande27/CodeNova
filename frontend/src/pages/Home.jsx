import React from "react";

import Footer from "../components/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-200">
    
      {/* Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl mx-auto px-16 py-10">
        {/* Left text */}
        <div className="md:w-1/2 space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Master Computer Science with{" "}
            <span className="text-green-500">CodeNova</span>
          </h1>
          <p className="text-gray-400 text-lg">
            Interactive learning platform designed for B.Tech CSE students to
            master core subjects, programming, DSA, aptitude, and interview prep.
          </p>
          <button className="bg-green-500 text-gray-900 px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition shadow-lg">
            Get Started
          </button>
        </div>

        {/* Right image/illustration */}
        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-40 h-70 bg-green-500 opacity-20 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-purple-500 opacity-20 rounded-full blur-3xl"></div>
            <img
              src="/home.png"
              alt="Hero Illustration"
              className="rounded-xl shadow-2xl w-400 h-120 mb-1"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-6 text-center bg-gray-950">
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Learning shouldn’t feel random.
        </h2>
        <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg">
          Students jump between YouTube, random PDFs, scattered notes,
          and incomplete playlists. There’s effort — but no roadmap.
          No structure. No clarity.
        </p>
      </section>

      <section className="py-10 px-6 bg-gray-950 text-center relative">

        <h2 className=" text-4xl font-bold text-white mb-6">
          The CodeNova Ecosystem
        </h2>

        <p className="text-gray-400 max-w-3xl mx-auto mb-10 text-lg">
          Everything you need — connected in one structured learning system.
          No fragmentation. No confusion.
        </p>

        <div className="relative flex justify-center">
          <div className="absolute w-[400px] h-[400px] bg-green-500/10 blur-[100px] rounded-full"></div>

          <img
            src="/working.png"
            alt="CodeNova Ecosystem"
            className="relative z-10 w-full max-w-5xl"
          />
        </div>

      </section>

      <section className="py-24 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-10">
          How CodeNova Works
        </h2>

        <div className="grid md:grid-cols-4 gap-10">
          {["Learn", "Practice", "Revise", "Ace Interviews"].map((step, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:-translate-y-3 hover:border-green-500 transition duration-300"
            >
              <h3 className="text-xl font-semibold text-green-500 mb-4">
                {step}
              </h3>
              <p className="text-gray-400 text-sm">
                Structured modules designed to build deep understanding
                and long-term retention.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-10 px-6 text-center max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12">
          A Clear Learning Path
        </h2>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-gray-400 text-lg">
          <span className="border border-green-500 px-6 py-3 rounded-xl">
            Programming
          </span>
          →
          <span className="border border-green-500 px-6 py-3 rounded-xl">
            Core Subjects
          </span>
          →
          <span className="border border-green-500 px-6 py-3 rounded-xl">
            DSA
          </span>
          →
          <span className="border border-green-500 px-6 py-3 rounded-xl">
            Mock Interviews
          </span>
          →
          <span className="border border-green-500 px-6 py-3 rounded-xl">
            Placement Ready
          </span>
        </div>
      </section>




      {/* Features / Highlights */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white mb-10 text-center">
          Why CodeNova?
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition transform">
            <div className="text-4xl mb-4 text-green-400">📚</div>
            <h3 className="font-semibold text-lg mb-2">Structured Learning</h3>
            <p className="text-gray-400 text-sm">
              Clear, progressive courses in core CS subjects.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition transform">
            <div className="text-4xl mb-4 text-blue-400">💻</div>
            <h3 className="font-semibold text-lg mb-2">Programming Focus</h3>
            <p className="text-gray-400 text-sm">
              Hands-on coding exercises and language mastery.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition transform">
            <div className="text-4xl mb-4 text-purple-400">🗂️</div>
            <h3 className="font-semibold text-lg mb-2">DSA & Algorithms</h3>
            <p className="text-gray-400 text-sm">
              Master data structures and algorithms efficiently.
            </p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:scale-105 transition transform">
            <div className="text-4xl mb-4 text-yellow-400">🎯</div>
            <h3 className="font-semibold text-lg mb-2">Interview Prep</h3>
            <p className="text-gray-400 text-sm">
              HR & technical question practice with mock tests.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </div>

  );
}

export default Home;
