import { useEffect, useState } from "react";
// import { useAuth } from "../../context/AuthContext";

const AdminDashboard = () => {
  const token = localStorage.getItem("token");

  const [stats, setStats] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchStats(), fetchBookings()])
      .finally(() => setLoading(false));
  }, []);

  // const fetchDashboard = async () => {
  //   const res = await fetch("http://localhost:4000/api/admin/dashboard", {
  //     headers: { Authorization: `Bearer ${token}` }
  //   });
  //   const data = await res.json();
  //   setStats(data);
  // };

  const fetchStats = async () => {
    try {
      const res = await fetch("http://localhost:4000/api/admin/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStats(await res.json());
    } catch (err) {
      console.error("Stats fetch failed", err);
    }
  };

  const fetchBookings = async () => {
    try {
    const res = await fetch("http://localhost:4000/api/admin/bookings", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setBookings(data);
    setLoading(false);
  }
  catch (err) {
    console.error("Bookings fetch failed", err);
    setLoading(false);    
  };
  }
  /* ===============================
     STEP 3 — Confirm booking
     =============================== */
  const confirmBooking = async (id) => {
    // optimistic UI
    setBookings((prev) =>
      prev.map((b) =>
        b._id === id ? { ...b, status: "confirmed" } : b
      )
    );

    await fetch(`http://localhost:4000/api/admin/bookings/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ status: "confirmed" })
    });
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6 space-y-8 mt-24">

      {/* ===== Stats Cards ===== */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard title="Total Bookings" value={stats.totalBookings} />
          <StatCard title="Confirmed" value={stats.confirmedBookings} />
          <StatCard title="Pending" value={stats.pendingBookings} />
          <StatCard title="Revenue" value={`₹${stats.totalRevenue}`} />
        </div>
      )}

      {/* ===== Bookings Table ===== */}
      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">User</th>
              <th>Event</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(bookings) && bookings.map((b) => (
              <tr key={b._id} className="border-t">
                <td className="p-3">
                  <div className="font-medium">{b.user?.name}</div>
                  <div className="text-xs text-gray-500">{b.user?.email}</div>
                </td>

                <td>{b.eventType || "-"}</td>
                <td>₹{b.totalAmount}</td>

                <td>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      b.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {b.status}
                  </span>
                </td>

                <td>
                  {b.status === "pending" && (
                    <button
                      onClick={() => confirmBooking(b._id)}
                      className="text-sm bg-purple-600 text-white px-3 py-1 rounded"
                    >
                      Confirm
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ===== Reusable Stat Card ===== */
const StatCard = ({ title, value }) => (
  <div className="bg-white p-5 rounded-xl shadow">
    <p className="text-sm text-gray-500">{title}</p>
    <p className="text-2xl font-semibold mt-1">{value}</p>
  </div>
);

export default AdminDashboard;
