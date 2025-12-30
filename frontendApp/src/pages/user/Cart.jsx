import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Cart() {
  const { cart, increase, decrease } = useCart();
  const navigate = useNavigate();
  const { token,isAdmin, isLoggedIn } = useAuth();

  const cartItems = Object.entries(cart);
  const total = cartItems.reduce(
    (sum, [, item]) => sum + item.price * item.qty,
    0
  );

  const handleProceed = () => {
    if (cartItems.length === 0) {
      alert("Please add at least one item to proceed!");
      return;
    }
    if (!isLoggedIn) {
      // remember intent
      localStorage.setItem("redirectAfterLogin", "/booking");
      navigate("/login");
    } else {
      navigate("/booking");
    }
  };


  return (
    <div className="p-6 mt-24 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Cart</h2>

      {cartItems.length === 0 && (
        <p className="text-gray-500">Your cart is empty</p>
      )}

      {cartItems.map(([key, item]) => (
        <div key={key} className="flex gap-4 border-b py-4">
          <img
            src={item.img || "/placeholder.png"}
            className="w-20 h-20 rounded object-cover"
          />

          <div className="flex-1">
            <h4 className="font-semibold">{item.name}</h4>
            <p className="text-sm text-gray-500 capitalize">
              {item.type}
            </p>
            <p className="font-medium">₹{item.price}</p>
          </div>

          <div className="flex items-center border rounded">
            <button onClick={() => decrease(key)} className="px-3">−</button>
            <span className="px-3">{item.qty}</span>
            <button onClick={() => increase(key)} className="px-3">+</button>
          </div>
        </div>
      ))}

      <h3 className="mt-6 text-xl font-bold">
        Total: ₹{total}
      </h3>

      {!isAdmin && (
          <div className="space-y-3">
            {/* Primary: Direct Book (for main packages) */}
            {isLoggedIn ? (
      <Link to="/bookings">
      <button
        onClick={handleProceed}
        className="mt-6 w-full bg-[#B87C4C] text-white py-3 rounded-lg font-semibold hover:bg-[#A66A3B]"
      >
        Proceed
      </button>
      </Link>
      ) : (
              <Link to="/login" className="block">
                <button className="w-full bg-[#B87C4C] text-white py-4 rounded-lg font-semibold hover:bg-[#A66A3B] transition">
                  Login to Book Instantly
                </button>
              </Link>
            )}
    </div>
  )}
</div>
)}
