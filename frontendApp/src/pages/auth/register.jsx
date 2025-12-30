import React, { useState } from "react";
import { useNavigate } from "react-router-dom";  // ← ADD THIS
import axios from "axios";  // ← ADD THIS

export default function RegistrationForm() {
  const navigate = useNavigate();  // ← ADD THIS

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    otp: ""
  });

  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};

    if (form.name.trim().length < 3)
      newErrors.name = "Name must be at least 3 characters";

    if (!/^\S+@\S+\.\S+$/.test(form.email))
      newErrors.email = "Invalid email address";

    if (!/^[6-9]\d{9}$/.test(form.phone))
      newErrors.phone = "Invalid Indian phone number (10 digits, starts with 6-9)";

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(form.password)
    )
      newErrors.password =
        "Password must be 8+ chars, include uppercase, lowercase, number & symbol";

    if (form.password !== form.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Run validation first
    if (!validate()) {
      return;  // Stop if there are errors
    }

    try {
      // ← FIX: Use form.name, form.email etc. (you were using undefined variables)
      await axios.post("http://localhost:4000/register", {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password
      });

      alert("Registration successful. Please login.");
      navigate("/login");  // ← Now this works

    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
      console.error(err);  // Helpful for debugging
    }
  };

  return (
    <div className="py-12 flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className="w-80 border p-6 space-y-4 rounded-lg"
      >
        <h2
          className="text-2xl font-semibold text-center text-[#B87C4C]"
          style={{ fontFamily: "Playfair Display" }}  // ← Fixed capitalization
        >
          Create new account
        </h2>

        {/* Name */}
        <div>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            type="text"
            placeholder="Full Name"
            className="w-full border-2 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B87C4C] rounded"
          />
          {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
        </div>

        {/* Email */}
        <div>
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            type="email"
            placeholder="Email"
            className="w-full border-2 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B87C4C] rounded"
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Phone */}
        <div>
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            type="tel"
            placeholder="Phone Number (10 digits)"
            className="w-full border-2 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B87C4C] rounded"
          />
          {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
        </div>

        {/* Password */}
        <div>
          <input
            name="password"
            value={form.password}
            onChange={handleChange}
            type="password"
            placeholder="Password"
            className="w-full border-2 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B87C4C] rounded"
          />
          {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password}</p>}
        </div>

        {/* Confirm Password */}
        <div>
          <input
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            type="password"
            placeholder="Confirm Password"
            className="w-full border-2 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#B87C4C] rounded"
          />
          {errors.confirmPassword && (
            <p className="text-red-500 text-sm mt-1">{errors.confirmPassword}</p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-[#B87C4C] text-white py-3 rounded font-semibold text-lg hover:bg-[#A66A3B] transition"
        >
          Register
        </button>
      </form>
    </div>
  );
}