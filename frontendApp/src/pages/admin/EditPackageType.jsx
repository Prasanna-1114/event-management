import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPackageType, updatePackageType } from "../../services/api/packagesApi";

export default function EditPackageType() {
  const { id, slug } = useParams();
  const navigate = useNavigate();
  const [pkg, setpkg] = useState(null);

  useEffect(() => {
    getPackageType(id).then(res => setpkg(res.data));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setpkg(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (e) => {
    const { name, checked } = e.target;
    setpkg(prev => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await updatePackageType(id, pkg);
    navigate(`/packages/${slug}`);
  };

  if (!pkg) return null;
  return (
    <div className="max-w-3xl mx-auto mt-10 p-6 bg-white rounded-xl shadow space-y-6">
    
    {/* <form onSubmit={handleSubmit}>
      <h2>Edit Package Type</h2>

      <input
        value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })}
      />
      <button>Save</button>
    </form> */}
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
        <input
          type="number"
          name="basePrice"
          value={pkg.basePrice}
          onChange={handleChange}
          placeholder="Base Price"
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
