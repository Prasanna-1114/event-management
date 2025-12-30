// import { useAuth } from "../../context/AuthContext";
// import { useCart } from "../../context/CartContext";
// import { Link } from "react-router-dom";
// export default function EventTemplate({ event }) {
//   const { isLoggedIn, isAdmin } = useAuth();
//   const token = localStorage.getItem("token");
//   const { cart, addItem } = useCart();
//   const itemKey = event._id;

//   return (
//     // <div>
//     //   <h2>{data.name}</h2>
//     //   <h3>₹{data.price}</h3>
//     //   <p>{data.description}</p>
//     //   <ul>
//     //     {data.services.map((s, i) => (
//     //       <li key={i}>{s}</li>
//     //     ))}
//     //   </ul>
//     // </div>
//     <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">

//       {/* LEFT SECTION */}
      // <div className="lg:col-span-2 space-y-6">

      //   {/* About */}
      //   <div className="bg-white rounded-xl p-6 shadow">
      //     <h2 className="text-xl font-semibold mb-2">
      //       About This Event
      //     </h2>
      //     <p className="text-gray-600">
      //       {event.description}
      //     </p>
      //   </div>

      //   {/* What's Included */}
      //   <div className="bg-white rounded-xl p-6 shadow">
      //     <h2 className="text-xl font-semibold mb-4">
      //       What’s Included
      //     </h2>

      //     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      //       {event.services.map((item, index) => (
      //         <div
      //           key={index}
      //           className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
      //         >
      //           <span className="text-green-600 text-lg">✔</span>
      //           <p className="text-gray-700">{item}</p>
      //         </div>
      //       ))}
      //     </div>
      //   </div>

      //   {/* Perfect For */}
      //   <div className="bg-[#B87C4C] rounded-xl p-6">
      //     <h2 className="text-xl font-semibold mb-2">
      //       Perfect For
      //     </h2>
      //     <p className="text-gray-700">
      //       {event.packageSlug.charAt(0).toUpperCase() + event.packageSlug.slice(1)} Events
      //     </p>
      //   </div>

      //   {/* Why Choose */}
      //   <div className="bg-white rounded-xl p-6 shadow">
      //     <h2 className="text-xl font-semibold mb-4">
      //       Why Choose This Event?
      //     </h2>

      //     <div className="space-y-4">
      //       <div>
      //         <h3 className="font-semibold">All-Inclusive Solution</h3>
      //         <p className="text-gray-600">
      //           Everything you need in one comprehensive event package
      //         </p>
      //       </div>

      //       <div>
      //         <h3 className="font-semibold">Verified Vendors</h3>
      //         <p className="text-gray-600">
      //           Trusted and experienced service providers
      //         </p>
      //       </div>

      //       <div>
      //         <h3 className="font-semibold">Customizable Options</h3>
      //         <p className="text-gray-600">
      //           Tailor the event to match your specific requirements
      //         </p>
      //       </div>

      //       <div>
      //         <h3 className="font-semibold">Dedicated Coordinator</h3>
      //         <p className="text-gray-600">
      //           A coordinator to manage everything smoothly
      //         </p>
      //       </div>
      //     </div>
      //   </div>
      // </div>

//       {/* RIGHT PRICE CARD */}
//       <div className="bg-white rounded-xl p-6 shadow h-fit">
//         <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm mb-4">
//           ⭐ Popular Choice
//         </span>

//         <p className="text-gray-500">Event Price</p>
//         <h2 className="text-3xl font-bold text-[#B87C4C] mb-2">
//           {event.price}
//         </h2>

//         <p className="text-sm text-gray-500 mb-4">
//           *Base price, customizable based on requirements
//         </p>

//         <div className="text-sm text-gray-600 space-y-2 mb-6">
//           <p>📦 Services Included: {event.services.length}</p>
//         </div>


//         {!isAdmin && 
//         <button
//           onClick={() =>
//             addItem(event._id, {
//               name: event.title,
//               price: event.price,
//               img: event.img, // or event.img if that’s your field
//               type: "event",
//             })
//           }
//           className="w-full bg-[#B87C4C] text-white py-3 rounded-lg mb-3 hover:bg-[#A66A3B] transition"
//         >
//           Add to Cart
//         </button>
//         }
//         {isLoggedIn && !isAdmin &&
//         <Link to="/bookings">
//         <button className="w-full border border-[#B87C4C] text-[#B87C4C] py-3 rounded-lg hover:bg-[#B87C4C]/10 transition">
//           Book Now
//         </button>
//         </Link>
//         }
//         </div>
//     </div>
//   );
// }

import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

export default function EventTemplate({ event }) {
  const { isLoggedIn,isAdmin, requireLogin } = useAuth();
  const { addItem } = useCart();
  const navigate = useNavigate();
  const itemKey = event._id;

  const handleDirectBook = () => {
    if (!requireLogin()) {
      navigate("/login");
      return;
    }
    
    // Store package for direct booking (bypasses cart)
    localStorage.setItem("directBooking", JSON.stringify({
      type: "package",
      event: event,
      timestamp: Date.now()
    }));
    
    navigate("/bookings");
  };

  const handleAddToCart = () => {
    if (!requireLogin()) {
      navigate("/login");
      return;
    }
    addItem(event._id, {
      name: event.title,
      price: event.price,
      img: event.img,
      type: "event",
      packageSlug: event.packageSlug
    });
  };

  return (
    <div className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* LEFT SECTION - same as before */}
      <div className="lg:col-span-2 space-y-6">

        {/* About */}
        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-2">
            About This Event
          </h2>
          <p className="text-gray-600">
            {event.description}
          </p>
        </div>

        {/* What's Included */}
        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            What’s Included
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {event.services.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg"
              >
                <span className="text-green-600 text-lg">✔</span>
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Perfect For */}
        <div className="bg-[#B87C4C] rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-2">
            Perfect For
          </h2>
          <p className="text-gray-700">
            {event.packageSlug.charAt(0).toUpperCase() + event.packageSlug.slice(1)} Events
          </p>
        </div>

        {/* Why Choose */}
        <div className="bg-white rounded-xl p-6 shadow">
          <h2 className="text-xl font-semibold mb-4">
            Why Choose This Event?
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="font-semibold">All-Inclusive Solution</h3>
              <p className="text-gray-600">
                Everything you need in one comprehensive event package
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Verified Vendors</h3>
              <p className="text-gray-600">
                Trusted and experienced service providers
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Customizable Options</h3>
              <p className="text-gray-600">
                Tailor the event to match your specific requirements
              </p>
            </div>

            <div>
              <h3 className="font-semibold">Dedicated Coordinator</h3>
              <p className="text-gray-600">
                A coordinator to manage everything smoothly
              </p>
            </div>
          </div>
        </div>
      </div>


      {/* RIGHT PRICE CARD - Updated Buttons */}
      <div className="bg-white rounded-xl p-6 shadow h-fit">
        <span className="inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm mb-4">
          ⭐ Popular Choice
        </span>

        <p className="text-gray-500">Event Price</p>
        <h2 className="text-3xl font-bold text-[#B87C4C] mb-2">
          ₹{event.price.toLocaleString()}
        </h2>

        <div className="text-sm text-gray-600 space-y-2 mb-6">
          <p>📦 Services Included: {event.services.length}</p>
          <p>🎯 {event.packageSlug} Events</p>
        </div>

        {!isAdmin && (
          <div className="space-y-3">
            {/* Primary: Direct Book (for main packages) */}
            {isLoggedIn ? (
              <button
                onClick={handleDirectBook}
                className="w-full bg-[#B87C4C] text-white py-4 rounded-lg font-semibold hover:bg-[#A66A3B] transition transform hover:scale-[1.02] shadow-lg"
              >
                🚀 Book Now - {event.packageSlug}
              </button>
            ) : (
              <Link to="/login" className="block">
                <button className="w-full bg-[#B87C4C] text-white py-4 rounded-lg font-semibold hover:bg-[#A66A3B] transition">
                  Login to Book Instantly
                </button>
              </Link>
            )}

            {/* Secondary: Add to Cart (for customization) */}
            <button
              onClick={handleAddToCart}
              className="w-full border-2 border-[#B87C4C]/50 text-[#B87C4C] py-3 rounded-lg font-medium hover:bg-[#B87C4C]/5 transition"
              disabled={!isLoggedIn}
            >
              {isLoggedIn ? "➕ Add to Cart" : "Login to Add to Cart"}
            </button>
          </div>
        )}

        {isAdmin && (
          <Link to={`/admin/events/${event._id}/edit`}>
            <button className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
              Edit Package
            </button>
          </Link>
        )}
      </div>
    </div>
  );
}