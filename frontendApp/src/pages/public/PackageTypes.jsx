import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackageTypes } from "../../services/api/packagesApi";
import PackageTypeCard from "../../components/common/PackageTypeCard";
import { useAuth } from "../../context/AuthContext";

export default function PackageTypes() {
  const { slug } = useParams();
  const [types, setTypes] = useState([]);
  const { isAdmin, loading: authLoading } = useAuth();
  const token = localStorage.getItem("token");
  
  useEffect(() => {
    getPackageTypes(slug).then(res => setTypes(res.data));
  }, [slug]);

  return (
    <div  className="min-h-screen bg-gray-100 p-6">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2
        className="text-3xl font-bold text-center mb-6"
        style={{ fontFamily: "Playfair Display" }}
      >
        Event Packages
      </h2>
        {isAdmin && (
        <Link to={`/create-package-type?slug=${slug}`}>
          <button>+ Add Package Type</button>
        </Link>
        )}
      </div>
    <div  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {types.map(type => (
        <PackageTypeCard key={type._id} type={type} />
      ))}
      </div>
    </div>
  );
}
