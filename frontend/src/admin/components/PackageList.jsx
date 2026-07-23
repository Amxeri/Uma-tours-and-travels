import { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import api from "../../services/api";

export default function PackageList(
  { refresh, setEditingPackage }
) {
  const [packages, setPackages] = useState([]);
const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    fetchPackages();
  }, [refresh]);

  async function fetchPackages() {
  setLoading(true);

  try {
    const response = await api.get("/packages/");
    setPackages(response.data);
  } catch (error) {
    console.error(error);
  }

  setLoading(false);
}

  async function deletePackage(id) {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this package?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/packages/${id}`);

    alert("Package deleted successfully!");

    fetchPackages();
  } catch (error) {
    console.error(error);
    alert("Failed to delete package.");
  }
}

  return (
    <div className="bg-white shadow rounded-xl p-8 mt-10">

      <h2 className="text-2xl font-bold text-blue-700 mb-6">
        Tour Packages
      </h2>

      <input
  type="text"
  placeholder="Search packages..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  className="w-full border rounded-lg p-3 mb-6"
/>
<select
  value={category}
  onChange={(e) => setCategory(e.target.value)}
  className="w-full border rounded-lg p-3 mb-6"
>
  <option value="All">All Categories</option>
  <option value="Domestic">Domestic</option>
  <option value="International">International</option>
  <option value="Adventure">Adventure</option>
  <option value="Honeymoon">Honeymoon</option>
</select>

      {loading ? (
  <div className="text-center py-10 text-gray-500">
    Loading packages...
  </div>
) : packages.length === 0 ? (
        <p><div className="text-center py-16">
  <h2 className="text-2xl font-bold text-gray-500">
    No packages found
  </h2>

  <p className="text-gray-400 mt-2">
    Try changing your search or category filter.
  </p>
</div></p>
      ) : (
        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th className="text-left py-3">Title</th>
              <th className="text-left">Price</th>
              <th className="text-left">Category</th>
              <th className="text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {packages
  .filter((pkg) =>
    pkg.title.toLowerCase().includes(search.toLowerCase())
  )
  .filter((pkg) =>
    category === "All" || pkg.category === category
  )
  .map((pkg) => (
              <tr key={pkg.id} className="border-b">

                <td className="py-4">{pkg.title}</td>

                <td>{pkg.price}</td>

                <td>
  <span
    className={`px-3 py-1 rounded-full text-white text-sm
      ${
        pkg.category === "Domestic"
          ? "bg-blue-600"
          : pkg.category === "International"
          ? "bg-green-600"
          : pkg.category === "Adventure"
          ? "bg-orange-500"
          : "bg-purple-600"
      }`}
  >
    {pkg.category}
  </span>
</td>

                <td>
                 <button
  onClick={() => setEditingPackage(pkg)}
  className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded mr-2"
>
  <FaEdit />
</button>

<button
  onClick={() => deletePackage(pkg.id)}
  className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded"
>
  <FaTrash />
</button>
                </td>

              </tr>
            ))}
          </tbody>

        </table>
      )}

    </div>
  );
}