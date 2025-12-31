import { Link } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import { getPackages } from "../../services/api/packagesApi";
import PackageCard from "../../components/common/PackageCard";
import { useAuth } from "../../context/AuthContext";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const { isAdmin, loading: authLoading } = useAuth();
  const token = localStorage.getItem("token");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  
  useEffect(() => {
    getPackages().then(res => setPackages(res.data));
  }, []);

   // 🔹 FETCH
  const fetchPackages = useCallback(async () => {
    try {
      setLoading(true);
      const data = await fetchAllPackages();
      setPackages(Array.isArray(data) ? data : []);
    } catch {
      setError("Failed to load packages");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  // 🔹 FILTERED PACKAGES
  const filteredPackages = packages.filter((pkg) => {
    const matchSearch =
      pkg.name?.toLowerCase().includes(search.toLowerCase()) ||
      pkg.description?.toLowerCase().includes(search.toLowerCase());

    const matchCategory = category === "All" || pkg.eventType === category;

    return matchSearch && matchCategory;
  });

  const uniqueCategories = [
    "All",
    ...new Set(packages.map((p) => p.eventType)),
  ];

  // 🔹 ADMIN DELETE
  const handleDelete = async (pkgId) => {
    if (!isAdmin) return;
    if (!window.confirm("Delete this package?")) return;
    await deletePackageApi(pkgId, token);
    fetchPackages();
  };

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
      {/* FILTER BAR */}
      <div className="bg-white p-4 rounded shadow mb-6 grid md:grid-cols-3 gap-4">
        <input
          placeholder="Search packages"
          className="border p-2 rounded"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {uniqueCategories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>

        <select className="border p-2 rounded">
          <option>All Prices</option>
          <option>₹5k – ₹10k</option>
          <option>₹10k – ₹25k</option>
          <option>₹25k+</option>
        </select>
      </div>
      <div  className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {packages.map(pkg => (
        <PackageCard key={pkg._id} pkg={pkg} />
      ))}
      </div>
    </div>
  );
}
