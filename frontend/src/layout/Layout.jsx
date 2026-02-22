import React, { useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Check if we're on the home page (don't show back button)
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    // Check initial screen size
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarCollapsed(true);
      }
    };

    checkScreenSize();
    
    // Add resize listener
    window.addEventListener("resize", checkScreenSize);
    
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleSidebarToggle = (collapsed) => {
    setIsSidebarCollapsed(collapsed);
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <div className="flex h-screen bg-black text-white overflow-hidden">
      {/* Sidebar - Fixed on desktop, slide-in on mobile */}
      <Sidebar 
        isCollapsed={isSidebarCollapsed} 
        onToggle={handleSidebarToggle}
        isMobile={isMobile}
      />

      {/* Main Area - Adjust margin based on sidebar state */}
      <div
        className={`flex flex-col flex-1 w-full transition-all duration-300 ${
          isSidebarCollapsed ? "md:ml-16 ml-0" : "md:ml-64 ml-0"
        }`}
      >

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-gradient-to-b from-black via-gray-900 to-black">
          {/* Back Button - Inside main body, above page content */}
          {!isHomePage && (
            <div className="p-4">
              <button
                onClick={handleGoBack}
                className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-lg text-white hover:bg-gray-700 transition"
                aria-label="Go back"
              >
                <ArrowLeft size={20} />
                <span>Back</span>
              </button>
            </div>
          )}
          <div className="p-4 md:p-8 pt-0">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
