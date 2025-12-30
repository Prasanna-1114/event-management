import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
export default function About() {
  const [showEntry, setShowEntry] = useState(true);
  const [showNamaskaram, setShowNamaskaram] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const { isAdmin } = useAuth();

  useEffect(() => {
    // 1️⃣ Hide bride & groom after entry
    const entryTimer = setTimeout(() => {
      setShowEntry(false);
      setShowNamaskaram(true);

      // 🔔 Bell sound
      const bell = new Audio("/bell.mp3");
      bell.play();
    }, 2500);

    // 2️⃣ Hide namaskaram and show content
    const contentTimer = setTimeout(() => {
      setShowNamaskaram(false);
      setShowContent(true);
    }, 5500);

    return () => {
      clearTimeout(entryTimer);
      clearTimeout(contentTimer);
    };
  }, []);

  return (
    <div className="w-full min-h-screen text-gray-800 overflow-hidden bg-[#FFFFFF]">

      {/* ================= BRIDE & GROOM ENTRY ================= */}
      {showEntry && (
        <div className="relative w-full h-screen overflow-hidden flex items-end justify-center">

          {/* Bride */}
          <motion.img
            src="https://github.com/Prasanna-1114/Portfoilo/blob/main/image%20(1).jpg?raw=true"
            alt="Bride"
            initial={{ x: "-100vw" }}
            animate={{ x: "-180px" }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute bottom-24 w-80 z-10"
          />

          {/* Groom */}
          <motion.img
            src="https://github.com/Prasanna-1114/Portfoilo/blob/main/ChatGPT%20Image%20Dec%2020,%202025,%2012_56_50%20PM.png?raw=true"
            alt="Groom"
            initial={{ x: "100vw" }}
            animate={{ x: "180px" }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="absolute bottom-24 w-80 z-10"
          />
        </div>
      )}

      {/* ================= NAMASKARAM STAGE ================= */}
      {showNamaskaram && (
  <div className="relative w-full h-screen flex items-center justify-center overflow-hidden">

    {/* 🌹 Rose Petals */}
    {[...Array(30)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute bg-rose-400 opacity-80"
        style={{
          width: "10px",
          height: "14px",
          borderRadius: "60% 40% 60% 40%",
          left: `${Math.random() * 100}%`,
          top: "-10%",
        }}
        initial={{ y: -50, rotate: 0 }}
        animate={{ y: "120vh", rotate: 360 }}
        transition={{
          duration: 4 + Math.random() * 2,
          repeat: Infinity,
          ease: "linear",
          delay: Math.random() * 2,
        }}
      />
    ))}


          {/* 🙏 Namaskaram Bow */}
          <motion.img
            src="https://github.com/Prasanna-1114/Portfoilo/blob/main/ChatGPT%20Image%20Dec%2021,%202025,%2003_22_59%20PM.png?raw=true"
            alt="Namaskaram"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{
              opacity: 1,
              scale: 1,
              // rotate: [0, -5, 0], // bow effect
            }}
            transition={{
              duration: 1,
              ease: "easeInOut",
            }}
            className="w-80 z-10"
          />
        </div>
      )}

      {/* ================= ABOUT US CONTENT ================= */}
      {showContent && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="px-4 mt-10 max-w-6xl mx-auto"
        >

          {/* About Hero */}
          <section className="grid md:grid-cols-2 gap-8 items-center mb-16 mt-16">
            <div>
              <h2 className="text-4xl font-semibold mb-4 border-b-2 inline-block" style={{ fontFamily: "Playfair Display" }}>
                About Us
              </h2>
              <h3 className="text-3xl font-bold mb-4" style={{ fontFamily: "Playfair Display" }}>
                Crafting Unforgettable Events With Elegance & Passion
              </h3>
              <p className="text-lg text-gray-700">
                Welcome to Venora, where we turn your dream events into
                unforgettable memories with creativity, precision, and care.
              </p>
            </div>

            <div className="flex flex-wrap justify-end gap-4">
              <img src="https://www.vasavidecorations.com/uploads/blog-images/img_687a13c4e935a2.84165416.jpg" className="w-36 h-36 object-cover rounded-lg shadow-lg" />
              <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEes5cqTRIZlkZ5jNv-r2Cg6gdbxTQPU3kRQ&s" className="w-36 h-36 object-cover rounded-lg shadow-lg" />
              <img src="https://editaphotography.in/wp-content/uploads/2021/01/1st_pre_birthday_photo_shoot_baby_girl_Pune_India_Edita_Photography_003.jpg" className="w-36 h-36 object-cover rounded-lg shadow-lg" />
            </div>
          </section>

          {/* Who We Are */}
          <section className="grid md:grid-cols-2 gap-8 items-center mb-16 p-8 bg-[#F7F1DE] rounded-xl shadow-lg">
            <div>
              <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: "Playfair Display" }}>Who We Are</h3>
              <p className="text-gray-700">
                Venora is a passionate team of professional event planners
                dedicated to delivering magical celebrations with elegance
                and precision.
              </p>
            </div>
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCZhhWHA9r5LpP5fCQqvnOlgRDdcGqso1Y2g&s"
              className="w-full h-80 object-cover rounded-lg shadow-lg"
            />
          </section>

          {/* Our Services */}
          <section className="mb-16">
            <h3 className="text-3xl font-semibold text-center mb-6" style={{ fontFamily: "Playfair Display" }}>
              Our Services
            </h3>
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div className="bg-[#F7F1DE] p-6 rounded-xl shadow-lg">
                <img src="https://img.freepik.com/premium-photo/newlyweds-wedding-day-wedding-couple-with-wedding-bouquet-flowers-bride-groom_222709-1197.jpg" className="h-40 w-full object-cover rounded-lg mb-4" />
                <p className="font-semibold">Wedding Planning</p>
              </div>
              <div className="bg-[#F7F1DE] p-6 rounded-xl shadow-lg">
                <img src="https://shanqh.com/wp-content/uploads/2020/07/5be735a3514c4e5524debab9dc9da2d9.jpg" className="h-40 w-full object-cover rounded-lg mb-4" />
                <p className="font-semibold">Corporate Events</p>
              </div>
              <div className="bg-[#F7F1DE] p-6 rounded-xl shadow-lg">
                <img src="https://surpriseplanner.in/assets/photo/product/product_other_4491_1719049440.jpeg" className="h-40 w-full object-cover rounded-lg mb-4" />
                <p className="font-semibold">Birthday Parties</p>
              </div>
              <div className="bg-[#F7F1DE] p-6 rounded-xl shadow-lg">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgmfutcx5vBB2tdDaAXyav5gzAajSy4Kgcrw&s" className="h-40 w-full object-cover rounded-lg mb-4" />
                <p className="font-semibold">Baby Showers</p>
              </div>
            </div>
          </section>

          {/* Why Choose Us */}
          <section className="grid md:grid-cols-2 gap-8 items-start mb-16">
            <div>
              <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: "Playfair Display" }}>
                Why Choose Us?
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>✅ Experienced & Professional Team</li>
                <li>🎁 Customized Packages</li>
                <li>🔍 Attention to Detail</li>
              </ul>
            </div>
            <div className="bg-gray-100 p-6 rounded-xl shadow-lg">
              <p className="text-gray-700 mb-4">
                Venora made our wedding day truly unforgettable.
              </p>
              {!isAdmin && (
              <Link to="/contact">
              <button className="bg-gray-800 text-white px-6 py-3 rounded-lg">
                Get In Touch
              </button>
              </Link>
              )}
            </div>
          </section>

        </motion.div>
      )}
    </div>
  );
}