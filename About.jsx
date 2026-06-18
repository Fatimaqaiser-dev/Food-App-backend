import React from 'react'
import { FaTruck, FaUtensils, FaShieldAlt, FaClock } from "react-icons/fa";

function About() {
  return (
    <div className="bg-gray-50 min-h-screen py-12 px-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-10">
        <h2 className="text-center text-red-500 font-bold text-xl">
          About Us
        </h2>
        <h1 className="text-center text-gray-900 font-bold text-4xl mt-3">
          FoodFast — Fresh Food, Fast Delivery 🚀
        </h1>
        <p className="text-center text-gray-600 mt-6 max-w-3xl mx-auto leading-relaxed">
          We connect you with the best restaurants and home kitchens in your city,
          so you can enjoy delicious meals anytime, anywhere. Our mission is to make
          food ordering easy, fast, and enjoyable for everyone!
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12 text-center">

          <div className="bg-gray-50 hover:shadow-md transition p-6 rounded-xl border border-gray-100 flex flex-col items-center">
            <FaUtensils size={35} className="text-red-500" />
            <h3 className="font-bold text-gray-800 mt-3">Variety of Foods</h3>
            <p className="text-gray-500 text-sm mt-2">
              Burgers, Pizza, Drinks & Desserts
            </p>
          </div>

          <div className="bg-gray-50 hover:shadow-md transition p-6 rounded-xl border border-gray-100 flex flex-col items-center">
            <FaTruck size={35} className="text-red-500" />
            <h3 className="font-bold text-gray-800 mt-3">Fast Delivery</h3>
            <p className="text-gray-500 text-sm mt-2">
              Hot & fresh food at your doorstep
            </p>
          </div>

          <div className="bg-gray-50 hover:shadow-md transition p-6 rounded-xl border border-gray-100 flex flex-col items-center">
            <FaShieldAlt size={35} className="text-red-500" />
            <h3 className="font-bold text-gray-800 mt-3">Safe & Hygienic</h3>
            <p className="text-gray-500 text-sm mt-2">
              Verified restaurants & secure packaging
            </p>
          </div>

          <div className="bg-gray-50 hover:shadow-md transition p-6 rounded-xl border border-gray-100 flex flex-col items-center">
            <FaClock size={35} className="text-red-500" />
            <h3 className="font-bold text-gray-800 mt-3">24/7 Service</h3>
            <p className="text-gray-500 text-sm mt-2">
              Order anytime, we’re always available
            </p>
          </div>

        </div>

        
        <div className="mt-16 text-center max-w-3xl mx-auto">

          <h2 className="text-red-500 font-bold text-2xl">
            Our Journey
          </h2>

          <p className="text-gray-600 text-sm mt-3 leading-relaxed">
            FoodFast started with a simple idea — make food ordering easy and fast.
            Today we are growing with thousands of happy customers and restaurant partners.
          </p>

        </div>

      </div>

    </div>
  )
}

export default About
