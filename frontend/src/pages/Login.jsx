import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../api/userApi";
import toast from "react-hot-toast";


const Login = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginUser(formData);

      // Store auth data
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId);
      localStorage.setItem("userName", res.data.name);

      toast.success("login successfull 🎉");

      navigate("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "invalid passward or mail");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
     
      <div className="min-h-screen bg-black flex items-center justify-center px-4 relative overflow-hidden">

        {/* Background glow */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-500 opacity-20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-green-500 opacity-20 blur-3xl rounded-full"></div>

        {/* Card */}
        <div className="relative z-10 w-full max-w-md bg-gray-900 border border-gray-800 rounded-xl p-8 shadow-2xl">

          <h2 className="text-3xl font-bold text-white mb-2 text-center">
            Welcome Back 👋
          </h2>
          <p className="text-gray-400 text-sm text-center mb-6">
            Login to continue your CodeNova journey
          </p>

          {/* Error Message */}
          {error && (
            <p className="text-red-400 text-sm text-center mb-4">
              {error}
            </p>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Email */}
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter email"
                className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 transition"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-400 text-sm mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full bg-black border border-gray-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:border-green-500 transition"
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-500 text-black py-3 rounded-lg font-semibold hover:bg-green-600 transition transform hover:scale-[1.02] disabled:opacity-60"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Footer */}
          <p className="text-gray-400 text-sm text-center mt-6">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-green-400 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
