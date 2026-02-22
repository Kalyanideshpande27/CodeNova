import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ChevronLeft } from "lucide-react";

const Sidebar = ({ isCollapsed, onToggle, isMobile }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menu = [
    { name: "Profile", path: "/profile" },
    { name: "Dashboard", path: "/dashboard" },
    { name: "Settings", path: "/settings" },
    { name: "Logout", path: "/login" },
  ];

  const handleToggle = () => {
    onToggle(!isCollapsed);
  };

  const handleMobileToggle = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  // Determine sidebar classes based on state
  const getSidebarClasses = () => {
    if (isMobile) {
      // On mobile: always hidden unless opened
      return isMobileOpen ? "translate-x-0" : "-translate-x-full";
    }
    // On desktop: use collapsed state
    return isCollapsed ? "md:translate-x-0" : "md:translate-x-0";
  };

  const getSidebarWidth = () => {
    if (isMobile) {
      return "w-64";
    }
    return isCollapsed ? "md:w-16" : "md:w-64";
  };

  return (
    <>
      {/* Mobile Toggle Button - Visible only on mobile */}
      <button
        onClick={handleMobileToggle}
        className={`fixed top-20 left-4 z-[100] bg-gray-800 p-2 rounded-lg shadow-lg text-white hover:bg-gray-700 transition ${isMobile ? "block" : "hidden"}`}
        aria-label="Toggle sidebar"
      >
        {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Toggle Button - Always visible on desktop */}
      <button
        onClick={handleToggle}
        className={`fixed top-20 left-4 z-[100] bg-gray-800 p-2 rounded-lg shadow-lg text-white hover:bg-gray-700 transition ${isMobile ? "hidden" : "block"}`}
        aria-label="Toggle sidebar"
      >
        {isCollapsed ? <Menu size={24} /> : <ChevronLeft size={24} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-17 left-0 h-[calc(100vh-4rem)] bg-gray-900 border-r border-gray-800 flex flex-col transform transition-all duration-300 ease-in-out z-[90] ${getSidebarWidth()} ${getSidebarClasses()}`}
      >
        {/* Menu */}
        <nav className={`flex-1 px-4 space-y-2 overflow-y-auto pt-20 ${isCollapsed && !isMobile ? "md:px-2" : ""}`}>
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => {
                setIsMobileOpen(false);
              }}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg transition ${
                  isActive
                    ? "bg-green-500/10 text-green-400"
                    : "text-gray-300 hover:bg-green-500 hover:text-white"
                } ${isCollapsed && !isMobile ? "md:px-2 md:text-center" : ""}`}
              title={isCollapsed && !isMobile ? item.name : ""}
            >
              {isCollapsed && !isMobile ? item.name.charAt(0) : item.name}
            </NavLink>
          ))}
        </nav>

        {/* Footer - Hidden when collapsed on desktop or on mobile */}
        {!isCollapsed && !isMobile && (
          <div className="px-6 py-4 text-sm text-gray-500 flex-shrink-0">
            © 2025 CodeNova
          </div>
        )}
      </div>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        ></div>
      )}
    </>
  );
};

export default Sidebar;
