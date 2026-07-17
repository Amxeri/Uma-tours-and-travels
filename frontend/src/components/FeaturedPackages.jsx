import packages from "../data/packages";
import PackageCard from "./PackageCard";

export default function FeaturedPackages() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          Featured Tour Packages
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-12">
          Carefully selected packages for unforgettable journeys.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}

