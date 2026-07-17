import {
  FaAward,
  FaHeadset,
  FaGlobe,
  FaShieldAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaAward size={40} />,
    title: "Trusted Travel Experts",
    description: "Years of experience in planning memorable journeys.",
  },
  {
    icon: <FaHeadset size={40} />,
    title: "24/7 Customer Support",
    description: "We're here to help before, during, and after your trip.",
  },
  {
    icon: <FaGlobe size={40} />,
    title: "Worldwide Destinations",
    description: "Explore India and the world's top travel destinations.",
  },
  {
    icon: <FaShieldAlt size={40} />,
    title: "Safe & Secure Booking",
    description: "Transparent pricing with reliable booking assistance.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-blue-700 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center">
          Why Choose UMA Tours & Travels?
        </h2>

        <p className="text-center mt-4 text-blue-100 mb-12">
          We make every journey smooth, memorable, and stress-free.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white text-gray-800 rounded-2xl p-8 text-center shadow-lg hover:-translate-y-2 transition"
            >
              <div className="text-orange-500 flex justify-center mb-4">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-3">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}