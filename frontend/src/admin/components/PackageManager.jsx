import api from "../../services/api";
import { useState,useEffect } from "react";

export default function PackageManager({ editingPackage, refreshPackages, setEditingPackage }) {
  const [formData, setFormData] = useState({
    title: "",
    duration: "",
    price: "",
    category: "",
    description: "",
    image: "",
  });

  useEffect(() => {
  if (editingPackage) {
    setFormData({
      title: editingPackage.title,
      duration: editingPackage.duration,
      price: editingPackage.price,
      category: editingPackage.category,
      description: editingPackage.description,
      image: editingPackage.image,
    });
  }
}, [editingPackage]);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  async function handleImageUpload(e) {
  const file = e.target.files[0];

  if (!file) return;

  const uploadData = new FormData();
  uploadData.append("file", file);

  try {
    const response = await api.post(
      "/packages/upload",
      uploadData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    setFormData((prev) => ({
      ...prev,
      image: response.data.image_url,
    }));

    alert("Image uploaded successfully!");
  } catch (error) {
    console.error(error);
    alert("Image upload failed.");
  }
}

 async function handleSubmit(e) {
  e.preventDefault();

  try {
    if (editingPackage) {
      await api.put(
        `/packages/${editingPackage.id}`,
        formData
      );

      alert("Package updated successfully!");
    } else {
      await api.post("/packages/", formData);

      alert("Package added successfully!");
    }

    setFormData({
      title: "",
      duration: "",
      price: "",
      category: "",
      description: "",
      image: "",
    });

    setEditingPackage(null);

    refreshPackages();

  } catch (error) {
    console.error(error);
    alert("Operation failed.");
  }
}

  return (
    <div className="bg-white shadow rounded-xl p-8 mt-10">
      <h2 className="text-2xl font-bold text-blue-700 mb-6">
        Add Tour Package
      </h2>

      <form onSubmit={handleSubmit} className="grid gap-5">

        <input
          type="text"
          name="title"
          placeholder="Package Title"
          className="border rounded-lg p-3"
          value={formData.title}
          onChange={handleChange}
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration"
          className="border rounded-lg p-3"
          value={formData.duration}
          onChange={handleChange}
        />

        <input
          type="text"
          name="price"
          placeholder="Price"
          className="border rounded-lg p-3"
          value={formData.price}
          onChange={handleChange}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          className="border rounded-lg p-3"
          value={formData.category}
          onChange={handleChange}
        />

        <textarea
          name="description"
          rows="4"
          placeholder="Description"
          className="border rounded-lg p-3"
          value={formData.description}
          onChange={handleChange}
        />
        <div>
  <label className="block mb-2 font-semibold">
    Upload Image
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={handleImageUpload}
    className="border rounded-lg p-3 w-full"
  />

  {formData.image && (
    <img
      src={formData.image}
      alt="Preview"
      className="mt-4 w-64 rounded-lg shadow"
    />
  )}
</div>

        <button
          type="submit"
          className="bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg"
        >
          {editingPackage ? "Update Package" : "Add Package"}
        </button>

      </form>
    </div>
  );
}