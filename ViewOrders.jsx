import React, { useEffect, useState } from "react";
import axios from "axios";

function ViewOrders() {
  const [orders, setOrders] = useState([]);
  const [loadingId, setLoadingId] = useState(null);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:4000/api/orders/getorder",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setOrders(res.data.orders || []);
    } catch (err) {
      console.error(err.response?.data);
      alert("Error fetching orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      setLoadingId(id);

      const token = localStorage.getItem("token");

      const res = await axios.patch(
        `http://localhost:4000/api/orders/status/${id}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (res.data.success) {
        fetchOrders();
      } else {
        alert("Failed to update status");
      }
    } catch (err) {
      console.error(err.response?.data);
      alert("Error updating status");
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">

    
      <h1 className="text-3xl font-bold text-center text-red-600 mb-8">
        All Orders Dashboard
      </h1>

    
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {orders.map((order) => (
          <div
            key={order._id}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 border border-gray-200"
          >

            
            <div className="flex justify-between items-center border-b pb-2 mb-3">
              <div>
                <h2 className="text-sm font-semibold text-gray-800">
                  {order.name}
                </h2>
                <p className="text-xs text-gray-500">{order.email}</p>
              </div>

              <span
                className={`px-2 py-1 text-[10px] font-medium rounded-full text-white ${
                  order.status === "Pending"
                    ? "bg-yellow-500"
                    : order.status === "Completed"
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              >
                {order.status}
              </span>
            </div>

           
            <p className="text-gray-600 text-xs mb-3">
              <span className="font-semibold">Address:</span> {order.address}
            </p>

            
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-gray-700 mb-1">
                Items
              </h3>
              <ul className="text-xs text-gray-600 space-y-1">
                {order.items?.map((item) => (
                  <li key={item._id}>
                    {item.name} × {item.quantity} — ${item.price}
                  </li>
                ))}
              </ul>
            </div>

          
            <p className="font-semibold text-sm text-gray-800 mb-3">
              Total: ${order.totalAmount}
            </p>

            
            {order.status === "Pending" && (
              <button
                onClick={() => handleStatusChange(order._id, "Completed")}
                disabled={loadingId === order._id}
                className={`w-full bg-green-500 hover:bg-green-600 text-white py-1.5 text-sm rounded-lg font-medium transition ${
                  loadingId === order._id
                    ? "opacity-50 cursor-not-allowed"
                    : ""
                }`}
              >
                {loadingId === order._id ? "Updating..." : "Mark as Completed"}
              </button>
            )}

          </div>
        ))}

      </div>
    </div>
  );
}

export default ViewOrders;
