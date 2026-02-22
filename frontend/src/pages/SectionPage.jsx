import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";

const SectionPage = () => {
  const { sectionName } = useParams();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [activeItem, setActiveItem] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `http://localhost:5000/api/items/${encodeURIComponent(sectionName)}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setItems(res.data);
        if (res.data.length > 0) {
          setActiveItem(res.data[0]);
        }
      } catch (err) {
        console.error(err);
        setItems([]);
      } finally {
        setLoading(false);
      }
    };
    fetchItems();
  }, [sectionName]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-green-500/30 border-t-green-500 rounded-full animate-spin"></div>
          <p className="text-gray-400 font-medium">Loading {sectionName}...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 text-white p-6">
      
      {/* Header Section */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
          <span className="hover:text-green-400 cursor-pointer transition" onClick={() => navigate('/dashboard')}>Dashboard</span>
          <span>/</span>
          <span className="text-gray-300">{sectionName}</span>
        </div>
        <div className="flex items-center justify-between">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-green-400 to-green-500 bg-clip-text text-transparent">
            {sectionName}
          </h1>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/50 rounded-full border border-slate-700">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-gray-300">{items.length} Topics</span>
          </div>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Cards Grid */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((item, index) => (
              <motion.div
                key={item._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setActiveItem(item)}
                onClick={() => navigate(`/section/${sectionName}/${item._id}`)}
                className={`group relative p-6 rounded-2xl cursor-pointer transition-all duration-300 border overflow-hidden
                  ${activeItem?._id === item._id
                    ? "bg-gradient-to-br from-green-500/20 to-emerald-500/10 border-green-500/30 shadow-lg shadow-green-500/10"
                    : "bg-slate-800/40 border-slate-700/50 hover:border-slate-600 hover:bg-slate-800/60"
                  }`}
                whileHover={{ scale: 1.02, y: -4 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Background Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold
                      ${activeItem?._id === item._id 
                        ? "bg-green-500 text-black" 
                        : "bg-slate-700 text-gray-300 group-hover:bg-slate-600"
                      }`}>
                      {index + 1}
                    </div>
                    <motion.span 
                      animate={{ x: activeItem?._id === item._id ? 5 : 0 }}
                      className="text-gray-400 group-hover:text-green-400 transition-colors"
                    >
                      →
                    </motion.span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2">
                    {item.content?.substring(0, 80)}...
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-1">
          <AnimatePresence mode="wait">
            {activeItem && (
              <motion.div
                key={activeItem._id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="sticky top-6"
              >
                <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 shadow-2xl">
                  {/* Decorative Elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-green-500/10 rounded-full blur-3xl"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"></div>
                  
                  <div className="relative p-6">
                    {/* Preview Badge */}
                    <div className="flex items-center gap-2 mb-4">
                      <span className="px-3 py-1 text-xs font-medium bg-green-500/20 text-green-400 rounded-full border border-green-500/30">
                        Preview
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-2xl font-bold mb-4">{activeItem.name}</h2>
                    
                    {/* Description */}
                    <p className="text-gray-300 leading-relaxed mb-6">
                      {activeItem.content}
                    </p>

                    {/* Stats Row */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>~10 min</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-400">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>{activeItem.content?.split(' ').length} words</span>
                      </div>
                    </div>

                    {/* Action Button */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigate(`/section/${sectionName}/${activeItem._id}`)}
                      className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white shadow-lg shadow-green-500/25 transition-all"
                    >
                      Start Learning →
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default SectionPage;
