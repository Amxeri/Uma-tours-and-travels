import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section data-aos="fade-up" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold text-blue-700">
            Plan Your Dream Trip
          </h2>

          <p className="text-gray-600 mt-4">
            Fill out the form below and our travel experts will contact you shortly.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side - Form */}

          <div className="bg-white rounded-2xl shadow-lg p-8">

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-4"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-4"
              />

              <input
                type="text"
                placeholder="Destination"
                className="w-full border rounded-lg p-4"
              />

              <div className="grid grid-cols-2 gap-4">

                <input
                  type="date"
                  className="border rounded-lg p-4"
                />

                <input
                  type="number"
                  placeholder="Travelers"
                  className="border rounded-lg p-4"
                />

              </div>

              <textarea
                rows="5"
                placeholder="Tell us about your trip..."
                className="w-full border rounded-lg p-4"
              ></textarea>

              <button
                className="w-full bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold transition"
              >
                Send Inquiry
              </button>

            </form>

          </div>

          {/* Right Side */}

          <div className="bg-blue-700 rounded-2xl text-white p-8 flex flex-col justify-center">

            <h3 className="text-3xl font-bold mb-8">
              Contact Information
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <FaPhoneAlt />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-center gap-4">
                <FaWhatsapp />
                <span>+91 XXXXX XXXXX</span>
              </div>

              <div className="flex items-center gap-4">
                <FaEnvelope />
                <span>info@umatours.com</span>
              </div>

              <div className="flex items-center gap-4">
                <FaMapMarkerAlt />
                <span>Your Office Address</span>
              </div>

            </div>

            <button className="mt-10 bg-white text-blue-700 py-4 rounded-xl font-semibold hover:scale-105 transition">
              View on Google Maps
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}