import React from "react";
import { motion } from "framer-motion";

function CartPopup({ cartItems, setCartItems, onCheckout }) {

  const handleRemove = (index) => {
    const newCart = [...cartItems];
    newCart.splice(index, 1);
    setCartItems(newCart);
  };

  const totalPrice = cartItems
    .reduce((total, item) => total + Number(item.price), 0)
    .toFixed(2);

  return (
    <>
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"></div>

    
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}

        className="
          fixed top-1/2 left-1/2
          -translate-x-1/2 -translate-y-1/2
          w-[320px] sm:w-[380px]
          max-h-[80vh]
          bg-white
          shadow-2xl
          rounded-2xl
          z-50
          flex flex-col
        "
      >

       
        <div className="p-3 border-b flex items-center justify-between">
          <h2 className="text-lg font-bold text-red-600">
            Your Cart
          </h2>

          <span className="text-xs text-gray-500">
            {cartItems.length} items
          </span>
        </div>

       
        <div className="flex-1 overflow-y-auto p-3 space-y-3">

          {cartItems.length === 0 ? (
            <p className="text-gray-500 text-center py-10 text-sm">
              Your cart is empty 🛒
            </p>
          ) : (
            cartItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-gray-50 p-2 rounded-xl border"
              >

                <div className="flex items-center gap-3">

                  <img
                    src={item.img}
                    alt={item.title}
                    className="w-11 h-11 object-cover rounded-full border"
                  />

                  <div>
                    <p className="font-medium text-sm text-gray-800">
                      {item.title}
                    </p>
                    <p className="text-red-500 text-sm font-semibold">
                      ${item.price}
                    </p>
                  </div>

                </div>

                <button
                  onClick={() => handleRemove(index)}
                  className="text-red-500 text-sm font-bold px-2 py-1 rounded hover:bg-red-100"
                >
                  ✕
                </button>

              </div>
            ))
          )}

        </div>

        
        {cartItems.length > 0 && (
          <div className="p-3 border-t bg-white">

            <div className="flex justify-between font-bold text-base mb-2">
              <span>Total</span>
              <span className="text-red-600">${totalPrice}</span>
            </div>

            <button
              onClick={onCheckout}
              className="w-full bg-red-600 hover:bg-red-500 text-white py-2.5 rounded-xl font-semibold transition"
            >
              Proceed to Checkout
            </button>

          </div>
        )}

      </motion.div>
    </>
  );
}

export default CartPopup;