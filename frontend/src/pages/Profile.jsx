import React, { useEffect, useState } from "react";
import { getUser } from "../api/userApi";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import Lottie from "lottie-react";
import profileAnimation from "../assets/Waving.json"; // Your downloaded JSON

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");

        if (!token || !userId) {
          toast.error("Please login again");
          return;
        }

        const { data } = await getUser(userId, token);
        setUser(data);
      } catch (error) {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  if (loading)
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-950 to-black flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin"></div>
          <p className="text-gray-400 font-medium">Loading profile...</p>
        </div>
      </div>
    );

  if (!user) return null;

  return (
    <div className="min-h-screen relative bg-gradient-to-br from-slate-900 via-slate-950 to-black text-white p-4 md:p-6 lg:p-8 overflow-auto">
      {/* Background Effects */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 120, ease: "linear" }}
        className="absolute top-10 left-20 w-96 h-96 rounded-full bg-green-500/10 blur-3xl -z-10"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 150, ease: "linear" }}
        className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl -z-10"
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-500/5 blur-3xl -z-10"
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-green-400 via-white to-emerald-500 bg-clip-text text-transparent mb-2">
            My Profile
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Manage your account and track your learning progress
          </p>
        </motion.div>

        {/* Main Profile Card with Two-Column Layout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-slate-800/40 backdrop-blur-2xl border border-slate-700/50 rounded-3xl overflow-hidden shadow-2xl shadow-green-500/10"
        >
          <div className="flex flex-col lg:flex-row">
            {/* Left Column - Avatar & Stats */}
            <div className="w-full lg:w-2/5 p-6 md:p-8 border-b lg:border-b-0 lg:border-r border-slate-700/50">
              {/* Avatar Section */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex flex-col items-center mb-8"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full blur-xl opacity-40"></div>
                  <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden">
                    <Lottie
                      animationData={profileAnimation}
                      loop
                      autoplay
                      className="w-full h-full object-cover"
                    />
                  </div>
                </motion.div>

                <motion.h2 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl md:text-3xl font-bold mt-4 text-white"
                >
                  {user.name}
                </motion.h2>
                <span className="px-4 py-1.5 mt-2 text-sm bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-300 rounded-full border border-green-500/30">
                  {user.role || "Student"} ✨
                </span>
              </motion.div>

              {/* Stats Section */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-300 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  Your Progress
                </h3>
                <StatCard 
                  label="Courses Enrolled" 
                  value={user.coursesEnrolled || 0} 
                  color="from-blue-500 to-cyan-500" 
                  icon="📚"
                />
                <StatCard 
                  label="Topics Completed" 
                  value={user.topicsCompleted || 0} 
                  color="from-green-500 to-emerald-500" 
                  icon="🎯"
                />
                <StatCard 
                  label="Active Days" 
                  value={user.activeDays || 0} 
                  color="from-purple-500 to-pink-500" 
                  icon="🔥"
                />
              </div>
            </div>

            {/* Right Column - User Info */}
            <div className="w-full lg:w-3/5 p-6 md:p-8">
              <h3 className="text-xl font-semibold text-gray-200 mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                Account Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <InfoCard 
                  icon="📧" 
                  label="Email Address" 
                  value={user.email}
                  gradient="from-blue-500/20 to-cyan-500/20"
                  borderColor="border-blue-500/30"
                />
                <InfoCard 
                  icon="🏫" 
                  label="College/University" 
                  value={user.college || "Not specified"}
                  gradient="from-purple-500/20 to-pink-500/20"
                  borderColor="border-purple-500/30"
                />
                <InfoCard 
                  icon="🌿" 
                  label="Branch/Department" 
                  value={user.branch || "Not specified"}
                  gradient="from-green-500/20 to-emerald-500/20"
                  borderColor="border-green-500/30"
                />
                <InfoCard 
                  icon="📅" 
                  label="Academic Year" 
                  value={user.year || "Not specified"}
                  gradient="from-orange-500/20 to-red-500/20"
                  borderColor="border-orange-500/30"
                />
                <InfoCard 
                  icon="🕒" 
                  label="Member Since" 
                  value={new Date(user.createdAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                  gradient="from-cyan-500/20 to-blue-500/20"
                  borderColor="border-cyan-500/30"
                />
                <InfoCard 
                  icon="⭐" 
                  label="Account Status" 
                  value="Active"
                  gradient="from-green-500/20 to-emerald-500/20"
                  borderColor="border-green-500/30"
                  badge={true}
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white shadow-lg shadow-green-500/25 transition-all flex items-center justify-center gap-2"
                >
                  <span>✏️</span> Edit Profile
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 px-6 py-3 rounded-xl font-semibold bg-slate-700/50 hover:bg-slate-600/50 text-white border border-slate-600/50 transition-all flex items-center justify-center gap-2"
                >
                  <span>⚙️</span> Settings
                </motion.button>
              </div>

              {/* Achievement Badge Preview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-8 p-4 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-2xl shadow-lg">
                    🏆
                  </div>
                  <div>
                    <p className="text-amber-400 font-semibold">Keep Learning!</p>
                    <p className="text-gray-400 text-sm">Complete more courses to earn badges</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center text-gray-500 text-sm mt-8"
        >
          💡 Tip: Keep your profile updated to get personalized recommendations
        </motion.p>
      </div>
    </div>
  );
};

/* ---------- Reusable Components ---------- */

const InfoCard = ({ icon, label, value, gradient, borderColor, badge }) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -2 }}
    className={`bg-gradient-to-br ${gradient} border ${borderColor} rounded-2xl p-4 transition-all duration-300`}
  >
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-lg bg-slate-800/80 flex items-center justify-center text-lg flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-400 text-xs uppercase tracking-wider mb-1">{label}</p>
        <p className="text-white font-medium truncate">{value}</p>
      </div>
      {badge && (
        <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full border border-green-500/30">
          ✓
        </span>
      )}
    </div>
  </motion.div>
);

const StatCard = ({ label, value, color, icon }) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    className="bg-slate-900/50 border border-slate-700/50 rounded-2xl p-4 transition-all duration-300 hover:border-slate-600/50"
  >
    <div className="flex items-center justify-between mb-3">
      <div className="flex items-center gap-2">
        <span className="text-lg">{icon}</span>
        <span className="text-gray-400 text-sm">{label}</span>
      </div>
      <span className={`text-2xl font-bold bg-gradient-to-r ${color} bg-clip-text text-transparent`}>
        {value}
      </span>
    </div>
    {/* Progress Bar */}
    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(value * 10, 100)}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className={`h-full rounded-full bg-gradient-to-r ${color}`}
      />
    </div>
  </motion.div>
);

export default Profile;