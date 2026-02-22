import React from "react";
import { motion } from "framer-motion";

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gray-900 text-gray-300">
      
      {/* Animated Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large glowing orbs */}
        <motion.div 
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
          className="absolute -top-32 -left-32 w-96 h-96 bg-green-500/10 rounded-full blur-3xl"
        />
        <motion.div 
          initial={{ opacity: 0.3 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse" }}
          className="absolute -bottom-32 -right-32 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
        />
        
        {/* Floating particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ 
              x: Math.random() * 1000, 
              y: Math.random() * 200 + 100 
            }}
            animate={{ 
              y: [null, -20, 20, -20],
              opacity: [0.2, 0.5, 0.2]
            }}
            transition={{ 
              duration: 3 + Math.random() * 2, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-2 h-2 bg-green-600/50 rounded-full"
            style={{ left: `${15 + i * 15}%` }}
          />
        ))}
      </div>

      {/* Top Border with Gradient Animation */}
      <div className="relative">
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent"
        />
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.2 }}
          className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent opacity-60"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* ===== Brand Section ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <motion.h2 
            whileHover={{ scale: 1.02 }}
            className="text-3xl font-bold text-white mb-4 inline-block"
          >
            Code<span className="text-green-500">Nova</span>
          </motion.h2>
          <p className="text-gray-400 leading-relaxed text-sm mb-4">
            A structured ecosystem designed to guide Computer Science students
            from confusion to clarity — combining programming, core subjects,
            DSA, and interview preparation in one focused roadmap.
          </p>
          {/* Animated tag */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs"
          >
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            Learning Reimagined
          </motion.div>
        </motion.div>

        {/* ===== Quick Links ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white font-semibold mb-5 relative inline-block">
            Quick Links
            <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3 text-sm">
            {['Home', 'About', 'Roadmap', 'Contact'].map((item, index) => (
              <motion.li 
                key={item}
                whileHover={{ x: 5 }}
                className="hover:text-green-400 transition-colors cursor-pointer flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 bg-green-500/50 rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* ===== Learning Sections ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white font-semibold mb-5 relative inline-block">
            Explore
            <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3 text-sm">
            {['Programming', 'Core Subjects', 'Data Structures', 'Interview Prep'].map((item, index) => (
              <motion.li 
                key={item}
                whileHover={{ x: 5 }}
                className="hover:text-green-400 transition-colors cursor-pointer flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 bg-green-500/50 rounded-full opacity-0 hover:opacity-100 transition-opacity"></span>
                {item}
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* ===== Newsletter Section ===== */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h3 className="text-white font-semibold mb-5 relative inline-block">
            Stay Updated
            <span className="absolute -bottom-1 left-0 w-8 h-0.5 bg-green-500 rounded-full"></span>
          </h3>
          <p className="text-gray-400 text-sm mb-4">
            Subscribe to get the latest updates on courses and features.
          </p>
          <motion.div 
            whileFocusWithin={{ scale: 1.02 }}
            className="flex gap-2"
          >
            <input 
              type="email" 
              placeholder="Enter email"
              className="flex-1 px-4 py-2 bg-gray-800/50 border border-gray-700 rounded-lg text-sm text-white placeholder-gray-500 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500/50 transition-all"
            />
            <motion.button 
              whileHover={{ scale: 1.05, backgroundColor: "#10B981" }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 bg-green-500 text-gray-900 font-semibold rounded-lg text-sm transition-colors"
            >
              Join
            </motion.button>
          </motion.div>
          
          {/* Social Links */}
          <div className="mt-6">
            <p className="text-sm mb-3">Connect with us</p>
            <div className="flex space-x-3">
              {[
                { icon: "L", label: "LinkedIn" },
                { icon: "G", label: "GitHub" },
                { icon: "T", label: "Twitter" },
                { icon: "Y", label: "YouTube" }
              ].map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{ scale: 1.1, backgroundColor: "#10B981", color: "#000" }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 bg-gray-800/50 border border-gray-700 rounded-full flex items-center justify-center text-sm font-medium hover:border-green-500 transition-colors"
                  title={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      {/* ===== Bottom Section with Glassmorphism ===== */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        viewport={{ once: true }}
        className="relative border-t border-gray-800/50 bg-gray-900/50 backdrop-blur-sm"
      >
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} <span className="text-green-500 font-medium">CodeNova</span>. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-green-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-green-400 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-green-400 transition-colors">Cookie Policy</a>
          </div>
          <div className="flex items-center gap-2 text-xs text-gray-600">
            <span>Built with</span>
            <motion.span 
              whileHover={{ scale: 1.1 }}
              className="text-red-500"
            >
              ❤️
            </motion.span>
            <span>for learners worldwide</span>
            <span className="text-lg">🌍</span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

export default Footer;
