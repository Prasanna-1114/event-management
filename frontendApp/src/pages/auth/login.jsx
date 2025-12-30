// import { Link } from "react-router-dom";
// import React from "react";
// export default function Login() {
//   return (
//     <div className="min-h-screen flex items-center justify-center bg-[#F9F8F6]">
      
//       {/* Login Card */}
//       <div className="bg-white border rounded-lg shadow-md w-96 p-6">
        
//         {/* Username */}
//         <input
//           type="text"
//           placeholder="Email address or phone number"
//           className="w-full border rounded px-3 py-3 mb-3 mt-3 text-sm focus:outline-none focus:border-gray-500"
//         />

//         {/* Password */}
//         <input
//           type="password"
//           placeholder="Password"
//           className="w-full border rounded px-3 py-3 mb-4 mt-4 text-sm focus:outline-none focus:border-gray-500"
//         />

//         {/* Login Button */}
//         <Link to="/">
//         <button className="w-full bg-[#B87C4C] text-white py-3 rounded font-semibold text-lg hover:bg-[#A66A3B] transition">
//           Log in
//         </button>
//         </Link>

//         {/* Forgot Password */}
//         <p className="text-center text-sm text-blue-600 mt-4 cursor-pointer">
//           Forgotten password?
//         </p>

//         {/* Divider */}
//         <hr className="my-4" />

//         {/* Create Account */}
//         <div className="flex justify-center">
//           <Link to="/register">
//             <button className="bg-[#B87C4C] text-white px-6 py-3 rounded font-semibold hover:bg-[#A66A3B] transition">
//               Create new account
//             </button>
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:4000/login", { email, password });
      login(res.data); // store token + user in context and localStorage
      navigate(res.data.role === "admin" ? "/dashboard" : "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="py-16 flex items-center justify-center bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white border rounded-lg shadow-md w-96 p-6">
        <h2 className="text-xl font-bold text-center mb-4">Login</h2>
        {error && <p className="text-red-500 text-sm mb-3 text-center">{error}</p>}
        <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required className="w-full border rounded px-3 py-3 mb-3"/>
        <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required className="w-full border rounded px-3 py-3 mb-4"/>
        <button type="submit" className="w-full bg-[#B87C4C] text-white py-3 rounded font-semibold text-lg">Login</button>
        <p className="text-center text-sm text-blue-600 mt-4 cursor-pointer">
           Forgotten password?
         </p>

         {/* Divider */}
         <hr className="my-4" />

         {/* Create Account */}
         <div className="flex justify-center">
           <Link to="/register">
             <button className="bg-[#B87C4C] text-white px-6 py-3 rounded font-semibold hover:bg-[#A66A3B] transition">
               Create new account
             </button>
           </Link>
         </div>
      </form>
    </div>
  );
};

export default Login;
