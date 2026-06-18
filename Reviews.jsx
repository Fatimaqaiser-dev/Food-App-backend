import React from 'react'
import { useEffect, useState } from "react";
function Reviews() {
    const [reviews, setReviews] = useState([]);

useEffect(() => {
  const fetchReviews = async () => {
    const res = await axios.get("http://localhost:4000/api/reviews/get");

    const sorted = res.data.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    setReviews(sorted);
  };

  fetchReviews();
}, []);
  return (
    <div>
      <div className="max-w-5xl mx-auto px-4 py-10">

  <h2 className="text-2xl font-bold text-center text-red-600 mb-6">
    What Our Customers Say
  </h2>

  <div className="grid md:grid-cols-3 gap-5">
    {reviews.slice(0, 3).map((r, i) => (
      <div key={i} className="bg-white shadow-md border rounded-xl p-4">

        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-red-600">
            {r.name}
          </h3>

          <span className="text-yellow-400 text-sm">
            {"⭐".repeat(r.rating)}
          </span>
        </div>

        <p className="text-gray-600 text-sm mt-2">
          {r.comment}
        </p>

      </div>
    ))}
  </div>

  <div className="text-center mt-6">
    <a
      href="/review"
      className="text-red-600 font-semibold hover:underline"
    >
      See All Reviews →
    </a>
  </div>

</div>
    </div>
  )
}

export default Reviews

