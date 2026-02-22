import React, { useEffect, useState } from "react";
import { FaLaptopCode, FaBook, FaDatabase, FaLightbulb, FaClipboardCheck } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ProgressRing = ({ progress }) => {
  const radius = 40;
  const stroke = 6;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <svg height={radius * 2} width={radius * 2}>
      <circle
        stroke="#333"
        fill="transparent"
        strokeWidth={stroke}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <circle
        stroke="green"
        fill="transparent"
        strokeWidth={stroke}
        strokeDasharray={circumference + " " + circumference}
        style={{ strokeDashoffset, transition: "stroke-dashoffset 0.5s ease" }}
        r={normalizedRadius}
        cx={radius}
        cy={radius}
      />
      <text
        x="50%"
        y="50%"
        textAnchor="middle"
        dy="0.3em"
        fill="white"
        className="font-semibold"
      >
        {progress}%
      </text>
    </svg>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);

   const [user, setUser] = useState({
  name: "Guest",
  streak: 0,
  activeDays: 0,
});

  // Optional: Map icons to section names
  const iconsMap = {
    "Programming Languages": <FaLaptopCode />,
    "Core CSE Subjects": <FaBook />,
    DSA: <FaDatabase />,
    Aptitude: <FaLightbulb />,
    "Interview Prep": <FaClipboardCheck />,
  };

  useEffect(() => {
    const fetchSections = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/sections"); 
        // Assuming response.data = [{ name: 'Programming Languages' }, { name: 'DSA' }, ...]
        setCards(response.data);
      } catch (error) {
        console.error("Error fetching sections:", error);
        setCards([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSections();
  }, []);

  useEffect(() => {
  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await axios.get("http://localhost:5000/api/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
    } catch (err) {
      console.error("Error fetching user:", err);
    }
  };

  fetchUser();
}, []);

  const handleCardClick = (cardTitle) => {
    navigate(`/section/${encodeURIComponent(cardTitle)}`);
  };

  if (loading) return <p className="text-white p-6">Loading dashboard...</p>;

  return (
    <div className="flex min-h-screen bg-black text-white">
      <div className="flex-1 p-6">
        {/* Welcome Card */}
        <div className="bg-gradient-to-r from-green-900 to-green-600 rounded-xl p-6 mb-6 shadow-lg">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name} 👋</h1>
          <p className="text-gray-200">Keep your streak going! Your coding journey awaits 🚀</p>
          <div className="mt-4 flex gap-4">
            <span className="bg-white/20 px-4 py-2 rounded-full font-semibold flex items-center gap-1">
              🔥 Streak: {user.streak} Days
            </span>
            <span className="bg-white/20 px-4 py-2 rounded-full font-semibold flex items-center gap-1">
              📅 Active Days: {user.activeDays}
            </span>
          </div>
        </div>

        {/* Dashboard Cards */}
        <div>
          <h2 className="text-3xl font-semibold mb-8">Dashboard</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
            {cards.map((card) => (
              <div
                key={card.name}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 shadow-lg transition transform hover:scale-105 hover:shadow-2xl cursor-pointer"
                onClick={() => handleCardClick(card.name)}
              >
                <div className="text-4xl mb-4">{iconsMap[card.name] || <FaLaptopCode />}</div>
                <h3 className="text-lg font-semibold mb-2">{card.name}</h3>
                <p className="text-gray-400 text-sm">
                  Structured learning paths & progress tracking.
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Overall Progress + Continue Learning */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-900 rounded-xl p-6 shadow-md flex flex-col items-center justify-center">
            <h2 className="text-white font-semibold mb-4">Total Progress</h2>
            <ProgressRing progress={42} />
            <p className="text-gray-300 mt-4">Keep pushing! You’re doing great 🎯</p>
          </div>

          <div className="bg-gray-900 rounded-xl p-6 shadow-md flex flex-col justify-between">
            <h2 className="text-white font-semibold mb-2">Continue Learning</h2>
            <p className="text-gray-300 mb-4">DSA → Arrays → Level 2</p>
            <button className="bg-green-500 px-4 py-2 rounded hover:bg-green-600 transition self-start">
              Continue
            </button>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-gray-900 rounded-xl p-6 shadow-md">
          <h2 className="text-white font-semibold mb-4">Achievements</h2>
          <div className="flex flex-wrap gap-3">
            {["First Login", "7-Day Streak", "Completed First Topic"].map((ach, idx) => (
              <span
                key={idx}
                className="bg-gradient-to-r from-yellow-500 to-yellow-400 text-black px-4 py-2 rounded-full font-semibold"
              >
                🏆 {ach}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
