import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../../context/AuthContext"; // if you have it
 // optional if you want to clear cart

function BookingForm() {
  const navigate = useNavigate();
  const { user } = useAuth?.() || {}; // optional: pre-fill user data

  // Form state
  const [eventType, setEventType] = useState("");
  const [guests, setGuests] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventTime, setEventTime] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [contactPhone, setContactPhone] = useState(user?.phone || "");
  const [notes, setNotes] = useState("");

  // Booking data state
  const [bookingMode, setBookingMode] = useState("cart"); // "cart" or "direct"
  const [cartItems, setCartItems] = useState([]);
  const [directPackage, setDirectPackage] = useState(null);
  const [total, setTotal] = useState(0);

  // === DETECT DIRECT BOOKING FROM LOCALSTORAGE ===
  useEffect(() => {
    const direct = localStorage.getItem("directBooking");
    if (direct) {
      const data = JSON.parse(direct);
      localStorage.removeItem("directBooking"); // clear after reading

      if (data.type === "package" && data.event) {
        setBookingMode("direct");
        setDirectPackage(data.event);
        setTotal(data.event.price);
      }
    }
  }, []);

  // === LOAD CART IF IN CART MODE ===
  useEffect(() => {
    if (bookingMode === "cart") {
      const loadCart = async () => {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/login");
          return;
        }

        try {
          const res = await axios.get("http://localhost:4000/api/cart", {
            headers: { Authorization: `Bearer ${token}` },
          });

          const items = res.data.items || [];
          setCartItems(items);

          const sum = items.reduce((acc, item) => acc + item.price * (item.qty || 1), 0);
          setTotal(sum);
        } catch (err) {
          console.error("Failed to load cart", err);
          alert("Please log in again");
          navigate("/login");
        }
      };

      loadCart();
    }
  }, [bookingMode, navigate]);

  // === HANDLE SUBMIT ===
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation
    if (!eventType || !guests || !eventDate || !eventTime || !eventLocation || !contactPhone) {
      alert("Please fill all required fields");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    // Prepare items array for backend (fixes your validation error)
    let itemsToSend = [];

    itemsToSend = bookingMode === "direct" 
  ? [{
      itemId: directPackage._id,
      name: directPackage.title || directPackage.name,
      price: directPackage.price,
      qty: 1,
      type: "package"
    }]
  : cartItems.map(item => ({
      itemId: item.itemId || item._id,
      name: item.name,
      price: item.price,
      qty: item.qty || 1,
      type: "product" // or "package" if from packages
    }));

    if (itemsToSend.length === 0) {
      alert("No items to book!");
      return;
    }
    if (!itemsToSend[0].name) {
    alert("Item name is missing – please refresh and try again");
    return;
  }

    const bookingData = {
    eventType,
    guests: Number(guests),
    eventDate,
    eventTime,
    eventLocation,
    contactPhone,
    notes: notes || "",
    items: itemsToSend,           // ← Now has name and valid type
    totalAmount: total            // ← Matches your schema field
  };

    try {
      await axios.post("http://localhost:4000/api/bookings", bookingData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Optional: clear cart after successful booking
      if (bookingMode === "cart") {
        await axios.delete("http://localhost:4000/api/cart", {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      alert("Booking confirmed successfully!");
      navigate("/orders");
    } catch (err) {
      console.error("Booking failed:", err.response?.data || err);
      alert("Booking failed: " + (err.response?.data?.message || "Server error"));
    }
  };

  // If no items (empty cart or invalid direct booking)
  if ((bookingMode === "cart" && cartItems.length === 0) || 
      (bookingMode === "direct" && !directPackage)) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-gray-600">No items to book.</p>
        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-[#B87C4C] text-white px-6 py-3 rounded-lg"
        >
          Browse Services
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-8 mx-auto mt-12">
      <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
        {bookingMode === "direct" ? "Direct Package Booking" : "Complete Your Booking"}
      </h2>
      <p className="text-center text-gray-600 mb-8">
        {bookingMode === "direct" 
          ? `Booking: ${directPackage?.title}` 
          : "Review your selected services and event details"}
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Event Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Event Type <span className="text-red-500">*</span>
          </label>
          <select
            value={eventType}
            onChange={(e) => setEventType(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4 focus:border-[#B87C4C] focus:outline-none"
          >
            <option value="">Select event type</option>
            <option>Wedding</option>
            <option>Birthday</option>
            <option>Corporate Event</option>
            <option>Baby Shower</option>
            <option>Anniversary</option>
            <option>Other</option>
          </select>
        </div>

        {/* Guests */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Number of Guests <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            min="1"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            required
            placeholder="e.g., 100"
            className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4 focus:border-[#B87C4C]"
          />
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Event Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              min={new Date().toISOString().split("T")[0]}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Event Time <span className="text-red-500">*</span>
            </label>
            <input
              type="time"
              value={eventTime}
              onChange={(e) => setEventTime(e.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4"
            />
          </div>
        </div>

        {/* Venue Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Venue Address <span className="text-red-500">*</span>
          </label>
          <textarea
            rows="4"
            value={eventLocation}
            onChange={(e) => setEventLocation(e.target.value)}
            required
            placeholder="Full address with landmark, city, and PIN code"
            className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4 resize-none focus:border-[#B87C4C]"
          />
        </div>

        {/* Contact */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Contact Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            value={contactPhone}
            onChange={(e) => setContactPhone(e.target.value)}
            required
            placeholder="10-digit mobile number"
            className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4"
          />
        </div>

        {/* Notes */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Special Requests (Optional)
          </label>
          <textarea
            rows="3"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any preferences, themes, dietary needs, etc."
            className="mt-1 w-full rounded-lg border border-gray-300 py-3 px-4 resize-none"
          />
        </div>

        {/* Summary */}
        <div className="bg-[#B87C4C]/10 rounded-xl p-6 border border-[#B87C4C]/30">
          <h3 className="font-bold text-xl mb-4 text-[#B87C4C]">
            {bookingMode === "direct" ? "Package Summary" : "Cart Summary"}
          </h3>

          {(bookingMode === "cart" ? cartItems : [directPackage]).map((item, idx) => (
            <div key={item._id || idx} className="flex justify-between py-2">
              <div>
                <p className="font-semibold">{item.name || item.title}</p>
                <p className="text-sm text-gray-600">
                  ₹{item.price.toLocaleString()} × {item.qty || 1}
                </p>
              </div>
              <p className="font-bold">₹{(item.price * (item.qty || 1)).toLocaleString()}</p>
            </div>
          ))}

          <div className="border-t-2 border-[#B87C4C] mt-4 pt-4 flex justify-between text-xl font-bold">
            <span>Total Amount</span>
            <span className="text-[#B87C4C]">₹{total.toLocaleString()}</span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-[#B87C4C] hover:bg-[#A66A3B] text-white font-bold py-4 rounded-xl text-lg transition transform hover:scale-[1.02] shadow-lg"
        >
          Confirm Booking & Pay ₹{total.toLocaleString()}
        </button>
      </form>
    </div>
  );
}

export default BookingForm;