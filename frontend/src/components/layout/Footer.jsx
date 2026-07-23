import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function Footer() {
  return (
   <footer
  data-aos="fade-up"
  className="bg-gray-900 text-white"
>
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 lg:grid-cols-4 gap-10">

        {/* Company */}

        <div>
          <h2 className="text-2xl font-bold text-white">
            UMA Tours & Travels
          </h2>

          <p className="mt-4 text-gray-400">
            Your trusted travel partner for unforgettable domestic and
            international journeys.
          </p>

          <div className="flex gap-4 mt-6 text-xl">

            <a href="#">
              <FaFacebookF className="hover:text-orange-500 transition" />
            </a>

            <a href="#">
              <FaInstagram className="hover:text-orange-500 transition" />
            </a>

            <a href="#">
              <FaWhatsapp className="hover:text-orange-500 transition" />
            </a>

          </div>
        </div>

        {/* Quick Links */}

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/packages">Packages</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Services */}

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Services
          </h3>

          <ul className="space-y-3">
            <li>Tour Packages</li>
            <li>Flight Booking</li>
            <li>Hotel Booking</li>
            <li>Visa Assistance</li>
            <li>Corporate Travel</li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 className="text-xl font-semibold text-white mb-4">
            Contact Us
          </h3>

          <div className="space-y-4">

            <div className="flex gap-3">
              <FaPhoneAlt />
              <span>+91 XXXXX XXXXX</span>
            </div>

            <div className="flex gap-3">
              <FaEnvelope />
              <span>info@umatours.com</span>
            </div>

            <div className="flex gap-3">
              <FaMapMarkerAlt />
              <span>Your Office Address</span>
            </div>

          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-500">
        © {new Date().getFullYear()} UMA Tours & Travels. All Rights Reserved.
      </div>
    </footer>
  );
}