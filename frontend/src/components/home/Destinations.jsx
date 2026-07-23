import goa from "../../assets/images/goa.jpg";
import kashmir from "../../assets/images/kashmir.jpg";
import dubai from "../../assets/images/dubai.jpg";
import thailand from "../../assets/images/thailand.jpg";

const destinations = [
  {
    name: "Goa",
    image: goa,
  },
  {
    name: "Kashmir",
    image: kashmir,
  },
  {
    name: "Dubai",
    image: dubai,
  },
  {
    name: "Thailand",
    image: thailand,
  },
];

export default function Destinations() {
  return (
    <section 
  data-aos="zoom-in"
  className="py-24 ">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          Popular Destinations
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-12">
          Explore our most loved travel destinations.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {destinations.map((place) => (
            <div
              key={place.name}
              className="rounded-2xl overflow-hidden shadow-lg group cursor-pointer"
            >
              <div className="overflow-hidden">
                <img
                  src={place.image}
                  alt={place.name}
                  className="h-80 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              <div className="p-5 bg-white">
                <h3 className="text-2xl text-center font-semibold">
                  {place.name}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}