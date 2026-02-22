import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import Profile from "../pages/Profile";
import Dashboard from "../pages/Dashboard";
import Settings from "../pages/Settings";
import Layout from "../layout/Layout";
import SectionPage from "../pages/SectionPage";
import QuizPage from "../pages/QuizPage"; 

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact-us" element={<Contact />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Layout Routes */}
      <Route element={<Layout />}>
        <Route path="/profile" element={<Profile />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />

        {/* Dynamic Section & Quiz Pages */}
       <Route path="/section/:sectionName" element={<SectionPage />} />
        <Route path="/section/:sectionName/:itemId" element={<QuizPage />} />
      </Route>

      <Route
        path="*"
        element={
          <div className="min-h-screen bg-black flex items-center justify-center text-white">
            404 | Page Not Found
          </div>
        }
      />
    </Routes>
  );
};

export default AppRoutes;
