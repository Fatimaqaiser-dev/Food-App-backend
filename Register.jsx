import React, { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate, Link } from "react-router-dom";

function Register({ onClose }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    try {
      await axios.post("http://localhost:4000/api/register", {
        name: form.name,
        email: form.email,
        password: form.password
      });

      toast.success("Registration Successful!");

      setForm({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
      });

      onClose?.(); 
      navigate("/login");

    } catch (err) {
      console.error(err.response?.data);
      toast.error(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
     
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>

      
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4">

      
        <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-red-100">

          
          <h2 className="text-3xl font-bold text-red-600 text-center mb-2">
            Create Account
          </h2>

          <p className="text-center text-gray-500 mb-6">
            Sign up to start ordering 🍔
          </p>

       
          <form className="space-y-4" onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm Password"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-400"
              required
            />

            <button
              type="submit"
              className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-500 transition"
            >
              Register
            </button>

          </form>

          <p className="text-center text-gray-600 mt-6 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-red-500 font-semibold hover:underline">
              Login
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}

export default Register;