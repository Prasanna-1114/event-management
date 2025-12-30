import { Link, useNavigate, useParams } from "react-router-dom";
import { deletePackageType } from "../../services/api/packagesApi";
import { useAuth } from "../../context/AuthContext";


export default function PackageTypeCard({ type }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAdmin, loading: authLoading } = useAuth();
  const token = localStorage.getItem("token");

  const handleDelete = async () => {
    await deletePackageType(type._id);
    navigate(0); // refresh page
  };

  return (
    <Link to={`/packages/${slug}/${type._id}`}>
    {/* <div style={{ border: "1px solid teal", padding: 16 }}>
      <h3>{type.name}</h3>
      <p>₹{type.price}</p>

      <Link to={`/packages/${slug}/edit-type/${type._id}`}>
        <button>Edit</button>
      </Link>

      <button onClick={handleDelete}>Delete</button>
    </div> */}
    <div className="rounded-xl overflow-hidden shadow bg-white">
      
      {/* Image with pastel overlay */}
      <div className="relative h-48">
        <img
          src={type.image}
          alt={type.name}
          className="w-full h-full object-cover"
        />

        {/* Pastel overlay */}
        <div className="absolute inset-0 bg-purple-200/30"></div>

        {/* Category badge */}
        {/* <span className="absolute top-3 left-3 bg-white/80 text-xs px-2 py-1 rounded">
          {type.packageSlug}
        </span> */}
       </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-semibold text-lg"  style={{ fontFamily: "Playfair Display" }}>{type.name}</h3>
        <p className="text-sm text-gray-600 mt-2">{type.description}</p>
        <p className="text-lg text-gray-800 mt-2 font-bold" style={{fontFamily:"playfairDisplay"}}>₹{type.price}</p>
      </div>
      {isAdmin && (
      <div className="flex justify-between items-center flex-center">
      <Link to={`/packages/:slug/edit-type/${type._id}`}  className="block text-gray-800 w-[50%] hover:bg-blue-800 hover:text-white px-6 pb-4">
        <button>Edit</button>
      </Link>

      <button  className="block text-gray-800 w-[50%] hover:bg-blue-800 hover:text-white px-10 pb-4" onClick={handleDelete}>Delete</button>
      </div>
      )}
    </div>
    </Link>
  );
}
