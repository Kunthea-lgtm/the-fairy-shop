import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, User, Menu, X } from "lucide-react";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-stone-100 shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        
        <div to="/" className="flex items-center gap-2">
            <img
                src="/logo.jpg"
                alt="The-Fairy Logo"
                className="h-10 w-10 object-cover rounded-full border-2 border-black"
            />
            <span className="text-2xl font-bold text-black">
                The-Fairy
            </span>
        </div>


        {/* Navbar */}
        <section>
        <nav className="hidden md:flex space-x-6 font-medium text-gray-700">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-pink-500" : ""}>Home</NavLink>
          <NavLink to="/shop" className={({ isActive }) => isActive ? "text-pink-500" : ""}>Shop</NavLink>
          <NavLink to="/about" className={({ isActive }) => isActive ? "text-pink-500" : ""}>About</NavLink>
          <NavLink to="/contact" className={({ isActive }) => isActive ? "text-pink-500" : ""}>Contact</NavLink>
        </nav>
        </section>

        
        <section>
        <div className="flex items-center gap-5 ">
            <Link to="/Cart" >
                <ShoppingCart className="w-6 h-6 text-gray-700 hover:text-pink-500 cursor-pointer" />
            </Link>
            
            <Link to="/Account">
                <User className="w-6 h-6 text-gray-700 hover:text-pink-500 cursor-pointer" />
            </Link>

          {/*  menu button */}
            <button
                className="md:hidden"
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
        </div>
        </section>
    </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white shadow-md px-6 py-4 space-y-2 flex flex-col">
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
          <NavLink to="/shop" onClick={() => setMenuOpen(false)}>Shop</NavLink>
          <NavLink to="/about" onClick={() => setMenuOpen(false)}>About</NavLink>
          <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
        </nav>
      )}
    </header>
  );
};

export default Header;
