// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import { AuthProvider } from "./context/AuthContext.jsx";
// import { CartProvider, useCart } from "./context/CartContext.jsx";
// import { BrowserRouter } from "react-router-dom";

// function RootWrapper() {
//   const { clearCart } = useCart(); // ✅ hook used inside component

//   return (
//     <AuthProvider clearCart={clearCart}>
//       <BrowserRouter>
//         <App />
//       </BrowserRouter>
//     </AuthProvider>
//   );
// }

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <CartProvider>
//       <RootWrapper />
//     </CartProvider>
//   </StrictMode>
// );
// main.jsx
// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
// import { AuthProvider } from "./context/AuthContext.jsx";
// import { CartProvider } from "./context/CartContext.jsx";
// import { BrowserRouter } from "react-router-dom";

// function Root() {
//   return (
//     <AuthProvider>                    {/* ← AuthProvider outermost */}
//       <CartProvider>                  {/* ← CartProvider inside, can safely use useAuth() */}
//         <BrowserRouter>
//           <App />
//         </BrowserRouter>
//       </CartProvider>
//     </AuthProvider>
//   );
// }

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <Root />
//   </StrictMode>
// );

// src/main.jsx
// src/main.jsx
import './index.css'
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { BrowserRouter } from "react-router-dom";

function Root() {
  return (
    <AuthProvider>                    {/* ← AuthProvider outermost */}
      <CartProvider>                  {/* ← CartProvider inside, can safely use useAuth() */}
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Root />
  </StrictMode>
);