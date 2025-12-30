// import { createContext, useContext, useState, useEffect } from "react";
// import axios from "axios";
// import { useAuth } from "./AuthContext";
// import { AuthContext } from "./AuthContext";
// import { AuthProvider } from "./AuthContext";
// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const auth = useAuth();
//   // const [cart, setCart] = useState({}); // itemId -> { name, price, img, type, qty }
//   const cartKey = auth.user ? `cart_${user._id}` : "cart_guest";
//   const [cart, setCart] = useState(() => {
//     return JSON.parse(localStorage.getItem(cartKey)) || {};
//   });
//   useEffect(() => {
//     localStorage.setItem(cartKey, JSON.stringify(cart));
//   }, [cart, cartKey]);

//   useEffect(() => {
//     if (auth.loading) return;

//     const key = auth.user ? `cart_${user._id}` : "cart_guest";
//     const stored = JSON.parse(localStorage.getItem(key)) || {};
//     setCart(stored);
//   }, [auth.user, auth.loading]);

//   // Load cart for the logged-in user on mount
//   useEffect(() => {
//     if (!auth.user) return; // wait until user exists
//     if (auth.loading) return; // wait until auth finishes
//     const loadCart = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         if (!token) return;

//         const res = await axios.get("http://localhost:4000/api/cart", {
//           headers: { Authorization: `Bearer ${token}` },
//         });

//         // ✅ Use empty array if items undefined
//         const backendCart = {};
//         (res.data.items || []).forEach((i) => {
//           backendCart[i.itemId] = i;
//         });

//         setCart(backendCart);
//       } catch (err) {
//         console.error("Failed to load cart", err);
//       }
//     };
//     loadCart();
//   }, [auth.user, auth.loading]);

//   const addItem = async (itemId, item) => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return;

//       await axios.post(
//         "http://localhost:4000/api/cart",
//         { itemId, ...item },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       setCart((prev) => ({
//         ...prev,
//         [itemId]: {
//           ...item,
//           qty: prev[itemId]?.qty ? prev[itemId].qty + 1 : 1,
//         },
//       }));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const increase = async (itemId) => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return;

//       const qty = cart[itemId].qty + 1;
//       await axios.put(
//         `http://localhost:4000/api/cart/${itemId}`,
//         { qty },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setCart((prev) => ({ ...prev, [itemId]: { ...prev[itemId], qty } }));
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const decrease = async (itemId) => {
//     try {
//       const token = localStorage.getItem("token");
//       if (!token) return;

//       const qty = cart[itemId].qty - 1;
//       await axios.put(
//         `http://localhost:4000/api/cart/${itemId}`,
//         { qty },
//         { headers: { Authorization: `Bearer ${token}` } }
//       );

//       setCart((prev) => {
//         const newCart = { ...prev };
//         if (qty <= 0) delete newCart[itemId];
//         else newCart[itemId].qty = qty;
//         return newCart;
//       });
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   const clearCart = () => {
//     setCart({});
//     localStorage.removeItem(cartKey);
//   };
//   const enhancedLogout = () => {
//     clearCart();
//     auth.logout();  // calls the original logout from AuthProvider
//   };

//   return (
//     <CartContext.Provider value={{ cart, addItem, increase, decrease, clearCart }}>
//       {/* Re-wrap ONLY the children with AuthProvider that has clearCart */}
//       <AuthProvider clearCart={clearCart}>
//         {children}
//       </AuthProvider>
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);

import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "./AuthContext";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { user, loading } = useAuth();
  // const [cart, setCart] = useState({}); // itemId -> { name, price, img, type, qty }
  const cartKey = user ? `cart_${user._id}` : "cart_guest";
  const [cart, setCart] = useState(() => {
    return JSON.parse(localStorage.getItem(cartKey)) || {};
  });
  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  }, [cart, cartKey]);

  useEffect(() => {
    if (loading) return;

    const key = user ? `cart_${user._id}` : "cart_guest";
    const stored = JSON.parse(localStorage.getItem(key)) || {};
    setCart(stored);
  }, [user, loading]);

  // Load cart for the logged-in user on mount
  useEffect(() => {
    if (!user) return; // wait until user exists
    if (loading) return; // wait until auth finishes
    const loadCart = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) return;

        const res = await axios.get("http://localhost:4000/api/cart", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // ✅ Use empty array if items undefined
        const backendCart = {};
        (res.data.items || []).forEach((i) => {
          backendCart[i.itemId] = i;
        });

        setCart(backendCart);
      } catch (err) {
        console.error("Failed to load cart", err);
      }
    };
    loadCart();
  }, [user, loading]);

  const addItem = async (itemId, item) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      await axios.post(
        "http://localhost:4000/api/cart",
        { itemId, ...item },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCart((prev) => ({
        ...prev,
        [itemId]: {
          ...item,
          qty: prev[itemId]?.qty ? prev[itemId].qty + 1 : 1,
        },
      }));
    } catch (err) {
      console.error(err);
    }
  };

  const increase = async (itemId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const qty = cart[itemId].qty + 1;
      await axios.put(
        `http://localhost:4000/api/cart/${itemId}`,
        { qty },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCart((prev) => ({ ...prev, [itemId]: { ...prev[itemId], qty } }));
    } catch (err) {
      console.error(err);
    }
  };

  const decrease = async (itemId) => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const qty = cart[itemId].qty - 1;
      await axios.put(
        `http://localhost:4000/api/cart/${itemId}`,
        { qty },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setCart((prev) => {
        const newCart = { ...prev };
        if (qty <= 0) delete newCart[itemId];
        else newCart[itemId].qty = qty;
        return newCart;
      });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <CartContext.Provider value={{ cart, addItem, increase, decrease }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);