import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackages } from "../../services/api/packagesApi";
import PackageCard from "../../components/common/PackageCard";
import { useAuth } from "../../context/AuthContext";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const { isAdmin, loading: authLoading } = useAuth();
  const token = localStorage.getItem("token");

  useEffect(() => {
    getPackages().then(res => setPackages(res.data));
  }, []);

  return (
    <div  className="min-h-screen bg-[#F9F8F6] p-6">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2
        className="text-3xl font-bold text-center mb-6"
        style={{ fontFamily: "Playfair Display" }}
      >
        Event Packages
      </h2>

        {/* 👇 CLICK NAVIGATION */}
        {isAdmin && (
        <Link to="/create-package">
          <button>+ Create Package</button>
        </Link>
        )}
      </div>
      <div  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {packages.map(pkg => (
        <PackageCard key={pkg._id} pkg={pkg} />
      ))}
      </div>
    </div>
  );
}
