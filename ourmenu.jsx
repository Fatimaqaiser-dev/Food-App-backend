import React, { useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";

function Ourmenu({ handleAddToCart }) {

  const fastFoodRef = useRef(null);
  const desiRef = useRef(null);
  const drinksRef = useRef(null);
  const dessertsRef = useRef(null);

  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const category = query.get("category");

  useEffect(() => {
    if (!category) return;

    const scrollMap = {
      fastFood: fastFoodRef,
      desi: desiRef,
      drinks: drinksRef,
      desserts: dessertsRef,
    };

    setTimeout(() => {
      scrollMap[category]?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 200);

  }, [category]);

  
  const menu = {
    fastFood: [
      { id: 1, name: "Burger", price: 500, img: "cheese.webp" },
      { id: 2, name: "Fried Chicken", price: 650, img: "fried.jpg" },
      { id: 3, name: "Fries", price: 300, img: "fries.webp" },
      { id: 4, name: "Nuggets", price: 450, img: "nuggets.jpg" },
      { id: 5, name: "Shawarma", price: 350, img: "shaw.jpg" },
      { id: 6, name: "Sandwich", price: 400, img: "sand.jpg" },
      { id: 7, name: "Pizza ", price: 250, img: "pizza.webp" },
      { id: 8, name: "Hot Dog", price: 300, img: "hot.jpg" },
    ],

    desi: [
      { id: 9, name: "Biryani", price: 400, img: "biryani.jpg" },
      { id: 10, name: "Karahi", price: 1200, img: "karahi.jpg" },
      { id: 11, name: "Nihari", price: 800, img: "nihari.jpg" },
      { id: 12, name: "Haleem", price: 500, img: "haleem.jpg" },
      { id: 13, name: "Kabab", price: 350, img: "kabab.jpg" },
      { id: 14, name: "Roll", price: 250, img: "roll.jpg" },
      { id: 15, name: "Chicken Handi", price: 900, img: "handi.jpg" },
      { id: 16, name: "Tikka", price: 600, img: "tikka.jpg" },
    ],

    drinks: [
      { id: 17, name: "Cola", price: 200, img: "coca.jpg" },
      { id: 18, name: "Sprite", price: 200, img: "sprite.jpg" },
      { id: 19, name: "Juice", price: 250, img: "juice.jpg" },
      { id: 20, name: "Lassi", price: 150, img: "lassi.jpg" },
      { id: 21, name: "Shake", price: 300, img: "straw.jpg" },
      { id: 22, name: "Water", price: 50, img: "glass.jpg" },
      { id: 23, name: "Coffee", price: 180, img: "coffee.jpg" },
      { id: 24, name: "Tea", price: 100, img: "greentea.jpg" },
    ],

    desserts: [
      { id: 25, name: "Ice Cream", price: 250, img: "ice.webp" },
      { id: 26, name: "Cake", price: 500, img: "cake.jpg" },
      { id: 27, name: "Brownie", price: 400, img: "brown.jpg" },
      { id: 28, name: "Donut", price: 200, img: "donut.jpg" },
      { id: 29, name: "Custard", price: 150, img: "custard.jpg" },
      { id: 30, name: "Gulab Jamun", price: 300, img: "jamun.jpg" },
      { id: 31, name: "Kheer", price: 250, img: "kheer.jpg" },
      { id: 32, name: "Jalebi", price: 200, img: "jalebi.jpg" },
    ],
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">

      <h1 className="text-red-600 text-center text-4xl font-bold">
        Our Menu
      </h1>

      <Section refProp={fastFoodRef} title="Fast Food" items={menu.fastFood} handleAddToCart={handleAddToCart} />
      <Section refProp={desiRef} title="Desi Food" items={menu.desi} handleAddToCart={handleAddToCart} />
      <Section refProp={drinksRef} title="Drinks" items={menu.drinks} handleAddToCart={handleAddToCart} />
      <Section refProp={dessertsRef} title="Desserts" items={menu.desserts} handleAddToCart={handleAddToCart} />

    </div>
  );
}

const Section = ({ refProp, title, items, handleAddToCart }) => {
  return (
    <div ref={refProp} className="px-4 md:px-10 py-12">

      <h2 className="text-2xl font-bold mb-6 border-l-4 border-red-500 pl-3">
        {title}
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md p-4 text-center cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >

            <img
              src={item.img}
              alt={item.name}
              className="w-24 h-24 mx-auto rounded-full object-cover transition-transform duration-300 hover:scale-110"
            />

            <h3 className="mt-3 font-semibold text-sm md:text-base">
              {item.name}
            </h3>

            <p className="text-red-500 font-bold text-sm md:text-base">
              Rs. {item.price}
            </p>

            <button
              onClick={() => handleAddToCart(item)}
              className="mt-3 w-full bg-red-600 text-white py-2 rounded transition-all duration-300 hover:bg-red-700 hover:scale-105"
            >
              Add to Cart
            </button>

          </div>
        ))}

      </div>

    </div>
  );
};
export default Ourmenu;
