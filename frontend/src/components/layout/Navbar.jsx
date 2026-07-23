import { useState,useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  return (
   <nav
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    scrolled
      ? "bg-white shadow-lg py-3"
      : "bg-transparent py-5"
  }`}
>
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className={`text-2xl font-bold ${
  scrolled ? "text-blue-700" : "text-white"
}`}>
          UMA Tours & Travels
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 font-medium">
          <Link to="/"className={`transition hover:text-orange-500 ${
  scrolled ? "text-gray-800" : "text-white"
}`} >
            Home
          </Link>

          <Link to="/about" className="hover:text-orange-500 transition">
            About
          </Link>

          <Link to="/packages" className="hover:text-orange-500 transition">
            Packages
          </Link>

          <Link to="/gallery" className="hover:text-orange-500 transition">
            Gallery
          </Link>

          <Link to="/contact" className="hover:text-orange-500 transition">
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="flex flex-col">

            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b hover:bg-gray-100"
            >
              Home
            </Link>

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b hover:bg-gray-100"
            >
              About
            </Link>

            <Link
              to="/packages"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b hover:bg-gray-100"
            >
              Packages
            </Link>

            <Link
              to="/gallery"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 border-b hover:bg-gray-100"
            >
              Gallery
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="px-6 py-4 hover:bg-gray-100"
            >
              Contact
            </Link>

          </div>
        </div>
      )}
    </nav>
  );
}