import React, { useState } from "react";
import axios from "axios";

function OrderForm({ cartItems, setCartItems, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !email || !address) {
      alert("Please fill all the fields!");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first to place an order!");
      return;
    }

    const orderData = {
      name,
      email,
      address,
      items: cartItems,
      totalAmount: cartItems.reduce(
        (total, item) =>
          total + Number(item.price) * (Number(item.quantity) || 1),
        0
      ),
    };

    try {
      await axios.post(
        "http://localhost:4000/api/orders/place-order",
        orderData,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Order placed successfully!");

      setCartItems([]);
      onClose();

    } catch (err) {
      alert("Failed to place order. Please try again.");
    }
  };

  return (
    <>
      
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>

     
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4">

        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">

         
          <h2 className="text-2xl font-bold text-red-600 text-center">
            Checkout
          </h2>

          <p className="text-gray-500 text-center text-sm mt-1 mb-6">
            Complete your order details
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
              required
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-red-400 outline-none"
              required
            />

            <textarea
              placeholder="Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full border border-gray-300 px-4 py-3 rounded-lg h-24 resize-none focus:ring-2 focus:ring-red-400 outline-none"
              required
            />

            
            <div className="flex gap-3 pt-2">

              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-500 text-white py-3 rounded-xl font-semibold transition"
              >
                Place Order
              </button>

              <button
                type="button"
                onClick={onClose}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-xl font-semibold transition"
              >
                Cancel
              </button>

            </div>

          </form>

        </div>
      </div>
    </>
  );
}

export default OrderForm;