import { Link, useNavigate } from "react-router-dom";
import { deletePackage } from "../../services/api/packagesApi";
import { useAuth } from "../../context/AuthContext";

export default function PackageCard({ pkg }) {
  const navigate = useNavigate();
  const { isAdmin, loading: authLoading } = useAuth();
  const token = localStorage.getItem("token");

  const handleDelete = async () => {
    try {
      await deletePackage(pkg._id);
      window.location.reload(); // simple refresh
    } catch (err) {
      alert(err.response.data.error);
    }
  };

  return (
    <Link to={`/packages/${pkg.slug}`}>
    {/* <div style={{ border: "1px solid #ccc", padding: 16 }}>
      <img src={pkg.image} width="200" />
      <h3>{pkg.name}</h3>
      <p>{pkg.description}</p>

      <Link to={`/packages/edit/${pkg._id}`}>
        <button>Edit</button>
      </Link>

      <button onClick={handleDelete}>Delete</button>
    </div> */}

    <div className="rounded-xl overflow-hidden shadow bg-white">
      
      {/* Image with pastel overlay */}
      <div className="relative h-48">
        <img
          src={pkg.image}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />

        {/* Pastel overlay */}
        <div className="absolute inset-0 bg-purple-200/30"></div>

        {/* Category badge */}
        <span className="absolute top-3 left-3 bg-white/80 text-xs px-2 py-1 rounded">
          {pkg.slug}
        </span>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg"  style={{ fontFamily: "Playfair Display" }}>{pkg.name}</h3>
        <p className="text-sm text-gray-600 mt-2">{pkg.description}</p>
      </div>
      {isAdmin && (
      <div className="flex justify-between items-center flex-center">
      <Link to={`/packages/edit/${pkg._id}`}  className="block text-gray-800 w-[50%] hover:bg-blue-800 hover:text-white px-6 pb-4">
        <button>Edit</button>
      </Link>

      <button  className="block text-gray-800 w-[50%] hover:bg-blue-800 hover:text-white px-10 pb-4" onClick={handleDelete}>Delete</button>
      </div>
      )}
    </div>
    </Link>
  );
}

