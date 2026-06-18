import React from "react";
import { Link } from "react-router-dom";

function Category() {
  const categories = [
    { name: "Fast Food", img: "/burger.jpg", link: "/menu?category=fastFood" },
    { name: "Desi Food", img: "/desi.jpg", link: "/menu?category=desi" },
    { name: "Drinks", img: "/drink.jpg", link: "/menu?category=drinks" },
    { name: "Desserts", img: "/dessert.jpg", link: "/menu?category=desserts" },
  ];

  return (
    <div className="px-4 md:px-8 lg:px-12 py-12 md:py-16 bg-gray-50">

      <div className="bg-white rounded-3xl shadow-lg p-6 md:p-10">

        <h2 className="text-center text-red-600 italic font-bold text-2xl md:text-3xl">
          Categories
        </h2>

        <h1 className="text-center text-gray-900 font-bold text-3xl md:text-4xl mt-3">
          Choose Your Favorite
        </h1>

        <p className="text-center text-gray-500 mt-3 text-sm md:text-base">
          Explore our delicious food categories and order your favorite meals.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-10">

          {categories.map((cat, index) => (
            <Link
              key={index}
              to={cat.link}
              className="bg-white rounded-2xl p-4 md:p-6 flex flex-col items-center border border-gray-100 shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group"
            >

              <img
                src={cat.img}
                alt={cat.name}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover border-4 border-red-500 group-hover:scale-110 transition-transform duration-300"
              />

              <p className="text-gray-800 font-semibold text-sm md:text-lg mt-4 text-center">
                {cat.name}
              </p>

            </Link>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Category;
