import React from "react";

function Checkout({ cartItems }) {
  const totalPrice = cartItems
    .reduce((total, item) => total + Number(item.price), 0)
    .toFixed(2);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">

      <h1 className="text-4xl font-bold text-center text-red-600 mb-10">
        Checkout
      </h1>

     
      {cartItems.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          Your cart is empty 🛒
        </div>
      ) : (
        <div className="max-w-3xl mx-auto">

          
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6">

            {cartItems.map((item, index) => (
              <div
                key={index}
                className="flex justify-between items-center py-3 border-b last:border-b-0"
              >

               
                <span className="text-gray-800 font-medium">
                  {item.title}
                </span>

              
                <span className="text-red-500 font-semibold">
                  ${item.price}
                </span>

              </div>
            ))}

          </div>

        
          <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-6 flex justify-between items-center">

            <span className="text-lg font-bold text-gray-800">
              Total Amount
            </span>

            <span className="text-2xl font-bold text-red-600">
              ${totalPrice}
            </span>

          </div>

          <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold text-lg shadow-md transition">
            Place Order
          </button>

        </div>
      )}

    </div>
  );
}

export default Checkout;
