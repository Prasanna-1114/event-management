import { useState } from "react";
import { createPackageType } from "../../services/api/packagesApi";

export default function CreatePackageType() {
  const [form, setForm] = useState({
    packageSlug: "",
    name: "",
    price: "",
    services: "",
    description: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      price: Number(form.price),
      services: form.services.split(",").map(s => s.trim())
    };

    await createPackageType(payload);
    alert("Package Type created!");
    setForm({
      packageSlug: "",
      name: "",
      image:"",
      price: "",
      services: "",
      description: ""
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6 pt-24">
      <div className="bg-white w-full max-w-xl rounded-xl shadow-lg p-6">

        <h2 className="text-2xl font-semibold text-gray-800">
          Add New Package Type
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Create a new event service package
        </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
            <label className="block text-sm font-medium text-gray-700">
              Event Type
            </label>
        <input
          name="packageSlug"
          placeholder="Package Slug (birthday)"
          value={form.packageSlug}
          onChange={handleChange}
          required
              className="mt-1 w-full rounded-lg border py-3 px-4"
        />
        <br />
        </div>

        <div>
            <label className="block text-sm font-medium text-gray-700">
              Package Name *
            </label>
        <input
          name="name"
          placeholder="Type Name (Deluxe)"
          value={form.name}
          onChange={handleChange}
          required
              className="mt-1 w-full rounded-lg border py-3 px-4"
        />
        <br />
    </div>
     <div>
            <label className="block text-sm font-medium text-gray-700">
              Base Price *
            </label>
        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
              className="mt-1 w-full rounded-lg border py-3 px-4"
        />
        <br />
      </div>
      
        <div>
            <label className="block text-sm font-medium text-gray-700">
              Services *
            </label>
        <input
          name="services"
          placeholder="Services (comma separated)"
          value={form.services}
          onChange={handleChange}
          required
              className="mt-1 w-full rounded-lg border py-3 px-4"
        />
        <br />
        </div>

         <div>
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="mt-1 w-full rounded-lg border py-3 px-4"
        />
        <br />
        </div>
        <div>
            <label className="block text-sm font-medium text-gray-700">
              Image Url
            </label>
        <input
              type="text"
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="https://example.com/image.jpg"
              className="mt-1 w-full rounded-lg border py-3 px-4"
            />
        <br />
        </div>
        <button type="submit" className="w-full bg-[#B87C4C] text-white font-medium py-3 rounded-lg transition">Create Package Type</button>
      </form>
    </div>
    </div>
  );
}
