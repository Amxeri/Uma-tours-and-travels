import { Link } from "react-router-dom";

export default function Navbar() {
  return (
  <nav className="fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <h1 className="text-3xl font-bold text-blue-700">
          UMA Tours & Travels
        </h1>

        <div className="flex gap-8 font-medium">
          <Link to="/" className="hover:text-blue-600 transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-blue-600 transition">
            About
          </Link>

          <Link to="/packages" className="hover:text-blue-600 transition">
            Packages
          </Link>

          <Link to="/gallery" className="hover:text-blue-600 transition">
            Gallery
          </Link>

          <Link to="/contact" className="hover:text-blue-600 transition">
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}