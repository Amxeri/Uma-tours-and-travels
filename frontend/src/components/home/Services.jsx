import {
  FaPlane,
  FaHotel,
  FaPassport,
  FaGlobeAsia,
  FaHeart,
  FaSuitcase,
} from "react-icons/fa";

const services = [
  {
    icon: <FaGlobeAsia size={40} />,
    title: "Tour Packages",
    desc: "Domestic and international holiday packages.",
  },
  {
    icon: <FaPlane size={40} />,
    title: "Flight Booking",
    desc: "Affordable flights with flexible options.",
  },
  {
    icon: <FaHotel size={40} />,
    title: "Hotel Booking",
    desc: "Comfortable stays at the best prices.",
  },
  {
    icon: <FaPassport size={40} />,
    title: "Visa Assistance",
    desc: "End-to-end visa guidance and documentation.",
  },
  {
    icon: <FaHeart size={40} />,
    title: "Honeymoon Packages",
    desc: "Romantic getaways tailored for couples.",
  },
  {
    icon: <FaSuitcase size={40} />,
    title: "Corporate Travel",
    desc: "Business travel planning made easy.",
  },
];

export default function Services() {
  return (
    <section data-aos="fade-up" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center text-blue-700">
          Our Services
        </h2>

        <p className="text-center text-gray-600 mt-4 mb-12">
          Everything you need for a smooth and memorable journey.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-orange-500 mb-4">{service.icon}</div>

              <h3 className="text-2xl font-semibold mb-2">
                {service.title}
              </h3>

              <p className="text-gray-600">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}