import { useEffect, useState } from "react";
import axios from "axios";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const token = localStorage.getItem("token");

        const res = await axios.get(
          "http://localhost:4000/api/orders/my",
          { headers: { Authorization: `Bearer ${token}` } }
        );

        setOrders(res.data);
      } catch (err) {
        console.error("Failed to load orders", err);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (loading) return <p className="mt-20 text-center">Loading orders...</p>;

  if (orders.length === 0)
    return <p className="mt-20 text-center">No orders yet</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 mt-16 space-y-6">
      <h2 className="text-2xl font-semibold">Your Orders</h2>

      {orders.map(order => (
        <div
          key={order._id}
          className="bg-white rounded-xl shadow p-5 space-y-4"
        >
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <p className="font-semibold">
                Booking ID: {order._id.slice(-6)}
              </p>
              <p className="text-sm text-gray-500">
                {new Date(order.createdAt).toLocaleDateString()}
              </p>
            </div>

            <span
              className={`px-3 py-1 rounded-full text-sm ${
                order.status === "confirmed"
                  ? "bg-green-100 text-green-700"
                  : "bg-yellow-100 text-yellow-700"
              }`}
            >
              {order.status}
            </span>
          </div>

          {/* Items */}
          <div className="space-y-2">
            {order.items.map(item => (
              <div key={item.itemId} className="flex justify-between text-sm">
                <span>
                  {item.name} × {item.qty}
                </span>
                <span>₹{item.price * item.qty}</span>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t pt-3 flex justify-between font-semibold">
            <span>Total</span>
            <span>₹{order.totalAmount}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
