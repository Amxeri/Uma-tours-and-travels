import { useNavigate } from "react-router-dom";
export default function PackageCard({ pkg }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:-translate-y-2 transition duration-300">
      <img
        src={pkg.image}
        alt={pkg.title}
        className="h-64 w-full object-cover"
      />

      <div className="p-6">
        <h3 className="text-2xl font-bold">{pkg.title}</h3>

        <p className="text-gray-500 mt-2">{pkg.duration}</p>

        <div className="flex justify-between items-center mt-6">
          <span className="text-2xl text-blue-700 font-bold">
            {pkg.price}
          </span>

          <button
  onClick={() =>
    navigate("/booking", {
      state: {
        packageName: pkg.title,
      },
    })
  }
  className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-3 rounded-lg transition"
>
  Book Now
</button>
        </div>
      </div>
    </div>
  );
}