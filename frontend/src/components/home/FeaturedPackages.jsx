import { useEffect, useState } from "react";
import api from "../../services/api";
import PackageCard from "../common/PackageCard";

export default function FeaturedPackages() {
  const [packages, setPackages] = useState([]);
const [loading, setLoading] = useState(true);
useEffect(() => {
  fetchPackages();
}, []);

async function fetchPackages() {
  try {
    const response = await api.get("/packages/");
    setPackages(response.data);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
}
  return (
    <section
  data-aos="fade-right"
  className="py-24 bg-white"
>
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          Featured Tour Packages
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-12">
          Carefully selected packages for unforgettable journeys.
        </p>

       <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
  {loading ? (
    <p>Loading packages...</p>
  ) : (
    packages.map((pkg) => (
      <PackageCard key={pkg.id} pkg={pkg} />
    ))
  )}
</div>
      </div>
    </section>
  );
}

