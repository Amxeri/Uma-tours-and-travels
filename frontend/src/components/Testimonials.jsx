import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Sharma",
    location: "Delhi",
    review:
      "Our Dubai trip was perfectly organized. Everything from flights to hotels was smooth. Highly recommended!",
  },
  {
    name: "Priya Patel",
    location: "Ahmedabad",
    review:
      "UMA Tours made our honeymoon unforgettable. Great service and excellent support throughout the journey.",
  },
  {
    name: "Amit Singh",
    location: "Guwahati",
    review:
      "Professional team, affordable prices, and quick visa assistance. Will definitely travel with them again.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-blue-700">
          What Our Customers Say
        </h2>

        <p className="text-center text-gray-500 mt-4 mb-12">
          Trusted by travelers across India.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition"
            >
              <div className="flex text-orange-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>

              <p className="text-gray-600 italic">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-bold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.location}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}