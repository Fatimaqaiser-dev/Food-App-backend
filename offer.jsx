import React from 'react';

function Offer() {
  const offers = [
    {
      title: "Burger Combo",
      desc: "1 Burger + Fries + Drink",
      price: "Rs 499",
      oldPrice: "Rs 699",
      img: "Bdeal.webp",
    },
    {
      title: "Pizza Deal",
      desc: "Buy 1 Large Pizza & Get 1 Free",
      price: "Rs 999",
      oldPrice: "Rs 1499",
      img: "2pizza.webp",
    },
    {
      title: "Dessert Pack",
      desc: "2 Ice Creams + 1 Brownie",
      price: "Rs 349",
      oldPrice: "Rs 499",
      img: "ice.webp",
    },
  ];

  return (
    <div className="bg-yellow-100 px-4 sm:px-10 py-16 mt-16">
      <h2 className="text-center text-yellow-600 font-bold text-2xl">
        Special Offers
      </h2>
      <h1 className="text-center text-black font-bold text-4xl mt-3">
        Deals & Discounts
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-10">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-lg border-2 border-yellow-500 p-4 flex flex-col items-center hover:scale-105 transition-transform duration-300"
          >
            <img
              src={offer.img}
              alt={offer.title}
              className="w-full sm:w-64 h-40 object-cover rounded-lg mb-4"
            />
            <h3 className="text-xl font-bold text-yellow-600 text-center">{offer.title}</h3>
            <p className="text-gray-700 text-sm mt-2 text-center">{offer.desc}</p>

            <div className="flex items-center gap-3 mt-3">
              <span className="text-lg font-bold text-black">{offer.price}</span>
              <span className="text-gray-500 line-through">{offer.oldPrice}</span>
            </div>

            <button className="bg-yellow-500 px-5 py-2 rounded text-white mt-4 hover:bg-yellow-600">
              Order Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Offer;
