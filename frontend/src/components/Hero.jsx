import heroImage from "../assets/images/hero.jpg";

export default function Hero() {
  return (
    <section
      className="relative h-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <div className="text-center text-white px-6 max-w-4xl">
         <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          Your Journey Begins Here
            </h1>

           <p className="mt-6 text-lg md:text-2xl text-gray-200 max-w-3xl mx-auto">
  Discover incredible destinations with expertly planned tours,
  seamless flight and hotel bookings, visa assistance, and unforgettable
  travel experiences across India and around the world.
</p>

          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-5">

            <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl font-semibold text-lg">
              Explore Packages
            </button>

            <button className="border-2 border-white hover:bg-white hover:text-black transition px-8 py-4 rounded-xl font-semibold text-lg">
              Plan My Trip
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}