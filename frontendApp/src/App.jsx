import { BrowserRouter, Routes, Route } from "react-router-dom";
import Packages from "./pages/public/Packages";
import PackageTypes from "./pages/public/PackageTypes";
import EventDetails from "./pages/public/EventDetails";
import CreatePackage from "./pages/admin/CreatePackage";
import CreatePackageType from "./pages/admin/CreatePackageType";
import EditPackage from "./pages/admin/EditPackage";
import EditPackageType from "./pages/admin/EditPackageType";
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Login from "./pages/auth/login";
import Cart from "./pages/user/Cart";
import AdminPanel from "./pages/admin/Dashboard";
import RegistrationForm from "./pages/auth/register";
import BookingForm from "./components/forms/BookingForm";
import Navbar from "./components/common/Navbar";
import Footer from "./components/common/Footer";
import Products from "./pages/public/Products";
import Orders from "./pages/user/Orders";
import AdminDashboard from "./pages/admin/AdminDashboard";
export default function App() {
  return (
    <>
    <Navbar />

      <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/admin/dashboard" element={<AdminPanel />} />
        <Route path="/register" element={<RegistrationForm />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/bookings" element={<BookingForm />} />
        <Route path="/products" element={<Products />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/packages/:slug" element={<PackageTypes />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/packages/:slug/:typeId" element={<EventDetails />} />
        <Route path="/create-package" element={<CreatePackage />} />
        <Route path="/create-package-type" element={<CreatePackageType />} />
        <Route path="/packages/edit/:id" element={<EditPackage />} />
        <Route path="/packages/:slug/edit-type/:id" element={<EditPackageType />} />
      </Routes>
      <Footer />
    </>
  );
}
