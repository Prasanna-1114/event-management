 import React from "react";
 import {Link, useNavigate} from "react-router-dom"
 import { useState, useEffect } from "react";
 import { useAuth } from "../../context/AuthContext";

const Navbar = () => {

  const navigate = useNavigate();
  const { isLoggedIn, isAdmin, loading, logout } = useAuth();

  const handleLogout = () => {
    logout();          // ONLY context logout
    navigate("/login");
  };
  if (loading) return null; 

  return (
  <nav className="relative top-0 left-0 w-full z-50 px-16 py-4 flex items-center justify-between bg-black/20 backdrop-blur-sm">
    
    {/* LEFT: Logo */}
    <div className="flex items-center">
      <Link to="/">
      <img
        src="https://github.com/Nagadivya9515/EvenTrack/blob/main/event-frontend/src/assets/uniqe_edzorb-removebg-preview.png?raw=true"
        alt="Logo"
        className="h-12 w-auto"
      />
      </Link>
    </div>

    {/* RIGHT: Navigation */}
    <ul className="flex items-center gap-10 text-white">
      <li><Link to="/">Home</Link></li>
      <li><Link to="/packages">Packages</Link></li>
      <li><Link to="/products">Venora Services</Link></li>
      <li><Link to="/about">About</Link></li>

      {!isAdmin && (
        <li><Link to="/cart">Cart</Link></li>
      )}

      {isAdmin && (
        <li><Link to="/dashboard">Dashboard</Link></li>
      )}

      {!isLoggedIn ? (
        <li><Link to="/login">Login</Link></li>
      ) : (
        <li>
          <button
            onClick={handleLogout}
            className="hover:text-red-300 transition"
          >
            Logout
          </button>
        </li>
      )}
    </ul>

  </nav>
);
};

export default Navbar;