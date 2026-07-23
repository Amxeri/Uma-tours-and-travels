import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import hero1 from "../../assets/images/hero1.jpg";
import hero2 from "../../assets/images/hero2.jpg";
import hero3 from "../../assets/images/hero3.jpg";
import hero4 from "../../assets/images/hero4.jpg";

const slides = [
  {
    image: hero1,
    title: "Discover Your Next Adventure",
    subtitle: "Explore breathtaking destinations with UMA Tours & Travels.",
  },
  {
    image: hero2,
    title: "Travel Beyond Boundaries",
    subtitle: "Domestic and international tours crafted for unforgettable memories.",
  },
  {
    image: hero3,
    title: "Luxury. Comfort. Adventure.",
    subtitle: "From flights to hotels, we take care of everything.",
  },
  {
    image: hero4,
    title: "Your Journey Begins Here",
    subtitle: "Book your dream vacation with confidence.",
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent((prev) =>
      prev === 0 ? slides.length - 1 : prev - 1
    );
  };

  return (
    <section data-aos="fade-up" className="relative h-screen overflow-hidden">

      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            current === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/55"></div>

          <div className="absolute inset-0 flex items-center justify-center">

            <div className="text-center text-white max-w-4xl px-6">

              <h1 className="text-5xl md:text-7xl font-bold">
                {slide.title}
              </h1>

              <p className="mt-6 text-lg md:text-2xl text-gray-200">
                {slide.subtitle}
              </p>

              <div className="mt-10 flex flex-col sm:flex-row gap-5 justify-center">

                <button
  onClick={() => navigate("/packages")}
  className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-semibold transition"
>
  Explore Packages
</button>

<button
  onClick={() => navigate("/contact")}
  className="border-2 border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
>
  Contact Us
</button>

              </div>

            </div>

          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur text-white w-12 h-12 rounded-full hover:bg-white/50 transition"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur text-white w-12 h-12 rounded-full hover:bg-white/50 transition"
      >
        ❯
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full transition ${
              current === index ? "bg-orange-500" : "bg-white"
            }`}
          />
        ))}
      </div>

    </section>
  );
}