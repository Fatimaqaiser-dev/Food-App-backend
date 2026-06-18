import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

function Login({ onClose }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = e =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        email: form.email,
        password: form.password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.data));

      toast.success("Login successful", { id: "login-success" });

      setForm({ email: "", password: "" });

      onClose?.(); 

      navigate("/");
      window.location.reload();

    } catch (err) {
      console.error(err.response?.data || err.message);
      toast.error(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <>
     
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>

      
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4">

       
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-red-100">

        
          <h2 className="text-3xl font-bold text-red-600 text-center mb-2">
            Welcome Back
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Login to continue ordering 🍔
          </p>

          
          <form className="space-y-5" onSubmit={handleSubmit}>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition"
            >
              Login
            </button>

          </form>

          
          <p className="text-center mt-6 text-gray-600 text-sm">
            Don't have an account?{" "}
            <Link to="/register" className="text-red-500 font-semibold hover:underline">
              Register
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Login;