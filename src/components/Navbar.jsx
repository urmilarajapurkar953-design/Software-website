import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  // lock background scroll when menu open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "auto";
  }, [mobileOpen]);

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-neutral-900 border-b border-neutral-700">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center z-50">
            <img src={logo} alt="logo" className="h-10 w-10 mr-2" />
            <span className="text-xl font-semibold">VirtualR</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex space-x-10">
            <li><a href="/#features" className="hover:text-orange-400 transition">Features</a></li>
            <li><a href="/#workflow" className="hover:text-orange-400 transition">Workflow</a></li>
            <li><a href="/#pricing" className="hover:text-orange-400 transition">Pricing</a></li>
            <li><a href="/#testimonials" className="hover:text-orange-400 transition">Testimonials</a></li>
          </ul>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex space-x-4">
            <Link
              to="/login"
              className="border px-4 py-2 rounded-md transition hover:bg-neutral-800"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              className="bg-linear-to-r from-orange-500 to-orange-800
                         px-4 py-2 rounded-md transition-all duration-200
                         hover:brightness-110 hover:-translate-y-[1px]"
            >
              Create Account
            </Link>
          </div>

          {/* Hamburger / Close */}
          <button
            className="lg:hidden z-50"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="fixed inset-0 bg-neutral-900 z-40 flex flex-col items-center justify-center space-y-6 text-lg">

          <a href="/#features" onClick={() => setMobileOpen(false)}>Features</a>
          <a href="/#workflow" onClick={() => setMobileOpen(false)}>Workflow</a>
          <a href="/#pricing" onClick={() => setMobileOpen(false)}>Pricing</a>
          <a href="/#testimonials" onClick={() => setMobileOpen(false)}>Testimonials</a>

          <div className="flex space-x-4 mt-8">
            <Link
              to="/login"
              onClick={() => setMobileOpen(false)}
              className="border px-4 py-2 rounded-md transition hover:bg-neutral-800"
            >
              Sign In
            </Link>

            <Link
              to="/register"
              onClick={() => setMobileOpen(false)}
              className="bg-linear-to-r from-orange-500 to-orange-800
                         px-4 py-2 rounded-md transition-all duration-200
                         hover:brightness-110 hover:-translate-y-[1px]"
            >
              Create Account
            </Link>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
