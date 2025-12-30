import { useState } from "react";
import { createPackage } from "../../services/api/packagesApi";

export default function CreatePackage() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    image: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(""); 
    try {
    await createPackage(form);
    alert("Package created successfully!");
    setForm({ name: "", slug: "", image: "", description: "" });
    } catch (err) {
      setError(err.response?.data?.error || "Failed to create package.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // <div>
    //   <h2>Create Package</h2>

    //   <form onSubmit={handleSubmit}>
    //     <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
    //     <br />

    //     <input name="slug" placeholder="Slug (birthday)" value={form.slug} onChange={handleChange} />
    //     <br />

    //     <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} />
    //     <br />

    //     <textarea
    //       name="description"
    //       placeholder="Description"
    //       value={form.description}
    //       onChange={handleChange}
    //     />
    //     <br />

    //     <button type="submit">Create Package</button>
    //   </form>
    // </div>
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6 pt-24">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-semibold text-gray-800">
          Add New Package
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Create a new event service package
        </p>

        {error && (
          <p className="text-red-500 text-sm mt-3">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">

          {/* Package Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Package Name *
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Premium Birthday Decoration"
              className="mt-1 w-full rounded-lg border py-3 px-4"
            />
          </div>

          {/* Event Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Event Type *
            </label>
            <select
              name="slug"
              value={form.slug}
              onChange={handleChange}
              required
              className="mt-1 w-full rounded-lg border py-3 px-4"
            >
              <option value="">Select event</option>
              <option value="birthday">Birthday</option>
              <option value="wedding">Wedding</option>
              <option value="anniversary">Anniversary</option>
              <option value="baby_shower">Baby Shower</option>
              <option value="newborn">New Born</option>
              <option value="house_warming">House Warming</option>
              <option value="surprise">Surprise Event</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              name="description"
              rows="4"
              value={form.description}
              onChange={handleChange}
              placeholder="What is included in this package?"
              className="mt-1 w-full rounded-lg border py-3 px-4"
            />
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Image URL
            </label>
            <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="mt-1 w-full rounded-lg border py-3 px-4"
            />
          </div>


          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#B87C4C] text-white font-medium py-3 rounded-lg transition"
          >
            {loading ? "Saving..." : "Add Package"}
          </button>

        </form>
      </div>
    </div>
  );
}
