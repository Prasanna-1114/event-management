import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser && storedUser !== "undefined") {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (data) => {
    // ✅ Always store token
    localStorage.setItem("token", data.token);

    // ✅ Always create a user object (NEVER undefined)
    const user = data.user
      ? data.user
      : {
          email: data.email,
          role: data.role,
          id: data.id
        };

    localStorage.setItem("user", JSON.stringify(user));
    setUser(user); // ✅ this makes isLoggedIn = true
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token: localStorage.getItem("token"),
        isLoggedIn: Boolean(user),
        isAdmin: user?.role === "admin",
        loading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);



// import { createContext, useContext, useState } from "react";

// const AuthContext = createContext();

// export const AuthProvider = ({ children }) => {
//   const token = localStorage.getItem("token");
//   const userData = localStorage.getItem("user");

//   useEffect(() => {
//   const storedUser = localStorage.getItem("user");
//   if (storedUser && storedUser !== "undefined") {
//     setUser(JSON.parse(storedUser));
//   }
// }, []);

//   const login = (data) => {
//   localStorage.setItem("token", data.token);
//   localStorage.setItem("user", JSON.stringify(data.user));
//   setUser(data.user);
// };


//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         token: user?.token,
//         isAdmin: user?.role === "admin",
//         isLoggedIn: !!user,
//         login,
//         logout,
//         requireLogin: () => {
//           if (!user) {
//             alert("Please log in to continue");
//             return false;
//           }
//           return true;
//         }
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

// export const useAuth = () => useContext(AuthContext);


// // import { createContext, useContext, useState } from "react";
// // import { Link , useNavigate} from "react-router-dom";
// // const AuthContext = createContext();

// // export const AuthProvider = ({ children }) => {
// //   const token = localStorage.getItem("token");
// //   const userData = localStorage.getItem("user");
// // const [user, setUser] = useState(
// //   userData && userData !== "undefined" ? JSON.parse(userData) : null
// // );


// //   const login = (data) => {
// //   localStorage.setItem("token", data.token);
// //   localStorage.setItem("user", JSON.stringify(data.user));
// //   setUser(data.user);
// // };


// // const requireLogin = () => {
// //   if (!isLoggedIn) {
// //     alert("Please log in to continue");
// //     // navigate("/login");
// //     return false;
// //   }
// //   return true;
// // };


// //   const logout = () => {
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("user");
// //     setUser(null);
// //   };

// //   return (
// //     <AuthContext.Provider
// //       value={{
// //         user,
// //         token,
// //         isAdmin: user?.role === "admin",
// //         isLoggedIn: !!user,
// //         login,
// //         logout,
// //         requireLogin
// //       }}
// //     >
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export const useAuth = () => useContext(AuthContext);
// // AuthContext.jsx
// // src/context/AuthContext.jsx
// // src/context/AuthContext.jsx
// // AuthContext.jsx
// // import { createContext, useContext, useState } from "react";

// // const AuthContext = createContext();

// // export const AuthProvider = ({ children, clearCart }) => {  // ← accept clearCart prop
// //   const storedUser = localStorage.getItem("user");
// //   const [user, setUser] = useState(
// //     storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null
// //   );

// //   const login = (data) => {
// //     localStorage.setItem("token", data.token);
// //     localStorage.setItem("user", JSON.stringify(data.user));
// //     setUser(data.user);
// //   };

// //   const logout = () => {
// //     clearCart?.();                    // ← use the passed clearCart
// //     localStorage.removeItem("token");
// //     localStorage.removeItem("user");
// //     setUser(null);
// //   };

// //   const requireLogin = () => {
// //     if (!localStorage.getItem("token")) {
// //       alert("Please log in to continue");
// //       return false;
// //     }
// //     return true;
// //   };

// //   return (
// //     <AuthContext.Provider
// //       value={{
// //         user,
// //         token: localStorage.getItem("token"),
// //         isAdmin: user?.role === "admin",
// //         isLoggedIn: !!localStorage.getItem("token"),
// //         login,
// //         logout,
// //         requireLogin,
// //       }}
// //     >
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // };

// // export const useAuth = () => useContext(AuthContext);