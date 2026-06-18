import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

function MyOrders() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("http://localhost:4000/api/orders/my-orders", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data.orders || []);
    } catch (error) {
      toast.error("Failed to load orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancelOrder = async (orderId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `http://localhost:4000/api/orders/cancel/${orderId}`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setOrders((prev) =>
        prev.map((order) =>
          order._id === orderId ? { ...order, status: "Cancelled" } : order
        )
      );

      toast.success("Order cancelled successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to cancel order");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 px-4 py-8">
      <Toaster position="top-right" />

      <h1 className="text-3xl font-bold text-center text-red-600 mb-8">
        My Orders
      </h1>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500">No orders found</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 border border-gray-200"
            >
             
              <div className="flex justify-between items-center border-b pb-2 mb-3">
                <h2 className="text-xs font-semibold text-gray-700">
                  Order #{order._id.slice(-6)}
                </h2>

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

             
              <div className="mb-3">
                {order.status === "Pending" && (
                  <p className="text-yellow-600 text-xs font-medium">
                    Pending
                  </p>
                )}
                {order.status === "Completed" && (
                  <p className="text-green-600 text-xs font-medium">
                    Delivered
                  </p>
                )}
                {order.status === "Cancelled" && (
                  <p className="text-red-600 text-xs font-medium">
                    Cancelled
                  </p>
                )}
              </div>

           
              <div className="mb-3">
                <h3 className="text-sm font-semibold text-gray-700 mb-1">
                  Items
                </h3>
                <ul className="text-xs text-gray-600 space-y-1">
                  {(order.items || []).map((item) => (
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
                  onClick={() => handleCancelOrder(order._id)}
                  className="w-full bg-red-500 text-white py-1.5 text-sm rounded-lg font-medium hover:bg-red-600 transition"
                >
                  Cancel Order
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyOrders;
