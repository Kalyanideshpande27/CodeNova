import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { UserCircle, LogOut, Menu, X } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = !!localStorage.getItem("token");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  const hideOnPages = [];
  const showLogo = !hideOnPages.includes(location.pathname);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-10xl mx-auto px-4 md:px-20 py-3 flex items-center">
        {/* Left: Logo */}
        {showLogo && (
          <Link
            to="/"
            className="text-xl md:text-2xl font-bold tracking-wide text-gray-900 hover:text-teal-600 transition"
          >
            Code<span className="text-teal-600">Nova</span>
          </Link>
        )}

        {/* Middle: spacer */}
        <div className="flex-1"></div>

        {/* Desktop Menu - Hidden on mobile */}
        <div className="hidden md:flex items-center gap-6">
          <Link
            to="/about"
            className="text-gray-700 font-medium hover:text-teal-600 transition"
          >
            About
          </Link>

          <Link
            to="/contact-us"
            className="text-gray-700 font-medium hover:text-teal-600 transition"
          >
            Contact
          </Link>

          {!isLoggedIn ? (
            <>
              <Link
                to="/login"
                className="text-gray-700 font-medium hover:text-teal-600 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="px-4 py-2 rounded-lg bg-teal-600 text-white font-medium hover:bg-teal-700 transition shadow-sm"
              >
                Signup
              </Link>
            </>
          ) : (
            <>
              <button
                onClick={() => navigate("/profile")}
                className="p-2 rounded-full hover:bg-teal-100 transition"
                title="Profile"
              >
                <UserCircle size={28} className="text-teal-700" />
              </button>

              <button
                onClick={handleLogout}
                className="p-2 rounded-full hover:bg-red-100 transition"
                title="Logout"
              >
                <LogOut size={22} className="text-red-600" />
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button - Visible only on mobile */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="flex flex-col px-4 py-3 space-y-3">
            <Link
              to="/about"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-700 font-medium hover:text-teal-600 transition"
            >
              About
            </Link>

            <Link
              to="/contact-us"
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-gray-700 font-medium hover:text-teal-600 transition"
            >
              Contact
            </Link>

            {!isLoggedIn ? (
              <>
                <Link
                  to="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-gray-700 font-medium hover:text-teal-600 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="px-4 py-2 rounded-lg bg-teal-600 text-white font-medium hover:bg-teal-700 transition shadow-sm text-center"
                >
                  Signup
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    navigate("/profile");
                    setIsMobileMenuOpen(false);
                  }}
                  className="p-2 rounded-full hover:bg-teal-100 transition"
                  title="Profile"
                >
                  <UserCircle size={28} className="text-teal-700" />
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="p-2 rounded-full hover:bg-red-100 transition"
                  title="Logout"
                >
                  <LogOut size={22} className="text-red-600" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
