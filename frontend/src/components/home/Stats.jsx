import CountUp from "react-countup";

const stats = [
  {
    number: 500,
    suffix: "+",
    title: "Tours Completed",
    icon: "🌍",
  },
  {
    number: 2000,
    suffix: "+",
    title: "Happy Travelers",
    icon: "😊",
  },
  {
    number: 50,
    suffix: "+",
    title: "Destinations",
    icon: "✈️",
  },
  {
    number: 4.9,
    suffix: "/5",
    decimals: 1,
    title: "Customer Rating",
    icon: "⭐",
  },
];

export default function Stats() {
  return (
    <section
      data-aos="fade-up"
      className="py-24 bg-blue-700 text-white"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">

        {stats.map((item, index) => (
          <div key={index}>

            <div className="text-5xl mb-4">
              {item.icon}
            </div>

            <h2 className="text-5xl font-bold">
  {item.number}
  {item.suffix}
</h2>

            <p className="mt-3 text-lg">
              {item.title}
            </p>

          </div>
        ))}

      </div>
    </section>
  );
}