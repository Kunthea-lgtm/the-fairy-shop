import React from "react";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-stone-100 text-black pt-12">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 md:grid-cols-3 gap-8">

        {/* Logo & Description */}
        <div>
          <h2 className="text-2xl font-bold text-pink-500 mb-4">The-Fairy</h2>
          <p className="text-gray-500">
            Discover the latest women’s fashion collection, curated with love
            for every occasion.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-600">
            <li>
              <Link to="/" className="hover:text-pink-500 transition">Home</Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-pink-500 transition">Shop</Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-pink-500 transition">About</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-pink-500 transition">Contact</Link>
            </li>
          </ul>
        </div>

        {/* Social  */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex items-center gap-4 mb-4">
            <a href="#" className="hover:text-pink-500 transition">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:text-pink-500 transition">
              <Instagram className="w-5 h-5" />
            </a>
          </div>

          
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 py-6 text-center text-gray-400">
        &copy; {new Date().getFullYear()} The-Fairy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
