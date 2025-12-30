import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { updatePackage, getPackages } from "../../services/api/packagesApi";

export default function EditPackage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pkg, setPkg] = useState({});

  useEffect(() => {
    getPackages().then(res => {
      const pkg = res.data.find(p => p._id === id);
      setPkg(pkg);
    });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPkg(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (e) => {
    const { name, checked } = e.target;
    setPkg(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updatePackage(id, pkg);
    navigate("/packages");
  };

  return (
    // <form onSubmit={handleSubmit}>
    //   <h2>Edit Package</h2>

    //   <input
    //     value={form.name || ""}
    //     onChange={e => setForm({ ...form, name: e.target.value })}
    //   />
    //   <button>Save</button>
    // </form>
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-6">
      
      {/* Preview Card */}
      {/* <div className="rounded-xl overflow-hidden shadow hover:shadow-lg transition">
        <div className="relative h-48">
          <img
            src={pkg.image || "/placeholder.png"}
            alt={pkg.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#B87C4C]"></div>
          <span className="absolute top-3 left-3 bg-white/80 text-xs px-2 py-1 rounded">
            {pkg.eventType}
          </span>
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg">{pkg.name}</h3>
          <p className="text-sm text-gray-600 mt-2">{pkg.description}</p>
          <p className="text-[#B87C4C] font-bold mt-2">₹{pkg.basePrice}</p>
        </div>
      </div> */}

      {/* Editable Form */}
      <form className="space-y-4" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          value={pkg.name}
          onChange={handleChange}
          placeholder="Package Name"
          className="w-full border rounded px-3 py-2"
          required
        />
        <input
          type="text"
          name="eventType"
          value={pkg.eventType}
          onChange={handleChange}
          placeholder="Event Type"
          className="w-full border rounded px-3 py-2"
          required
        />
        <textarea
          name="description"
          value={pkg.description}
          onChange={handleChange}
          placeholder="Description"
          className="w-full border rounded px-3 py-2"
        />
        <input
          type="text"
          name="image"
          value={pkg.image}
          onChange={handleChange}
          placeholder="Image URL"
          className="w-full border rounded px-3 py-2"
        />
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={pkg.isActive}
            onChange={handleToggle}
          />
          <label>Active</label>
        </div>
        <button
          type="submit"
          className="w-full bg-[#B87C4C] text-white py-3 rounded hover:bg-[#B87C4C]"
        >
          Update Package
        </button>
      </form>
    </div>

  );
}
