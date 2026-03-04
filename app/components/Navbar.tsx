"use client";

import { useState } from "react";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed w-full backdrop-blur-md bg-white/80 dark:bg-gray-900/80 shadow-md z-50 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        
        {/* Logo */}
        <h1 className="font-bold text-xl text-gray-900 dark:text-white">
          JNN_Group
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-900 dark:text-white font-medium">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                className="relative after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-blue-500 dark:after:bg-yellow-400 after:transition-all after:duration-300 hover:after:w-full"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-2xl text-gray-900 dark:text-white transition-transform duration-300"
        >
          {mobileOpen ? "✕" : "☰"}
        </button>

      </div>

      {/* Mobile Dropdown */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
          mobileOpen ? "max-h-60 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-6 pb-6 space-y-4">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-gray-200 dark:border-gray-700 pb-2 hover:text-blue-500 dark:hover:text-yellow-400 transition"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>

    </nav>
  );
};

export default Navbar;