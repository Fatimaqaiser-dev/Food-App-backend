import React from 'react'

function service() {
const services = [
  {
    title: "Fresh & Quality Food",
    desc: "The best ingredients prepared by expert chefs."
  },
  {
    title: "Fast Delivery",
    desc: "Your favorite food delivered hot and fresh."
  },
  {
    title: "Live Order Tracking",
    desc: "Track your order status in real-time."
  }
];





  return (
    <div>
      <div className="w-full px-10 mt-20 py-16 bg-yellow-100">

         <h1 className="text-center text-yellow-500 font-bold text-2xl">
        Our Services
      </h1>

      <h1 className="text-center text-black font-bold text-4xl mt-4">
        How Does It Work?
      </h1>

  
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow border-2 border-yellow-500 text-center"
          >
            <h3 className="text-xl font-bold text-yellow-500">
              {service.title}
            </h3>
            <p className="text-sm text-gray-700 mt-2">{service.desc}</p>
          </div>
        ))}
      </div>

    </div>
    </div>
  )
}

export default service

