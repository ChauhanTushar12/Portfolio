import React, { useState } from 'react';
import { Link } from "react-router-dom";
import Logo from "./TC.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div className='flex'>
          <img src={Logo} className='w-10 h-10' />
          <Link
            className="text-2xl no-underline font-bold text-white hover:text-gray-200 transition"
            to="/"
          >
            Tushar Chauhan
          </Link>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-6 text-white font-medium">
          <li>
            <Link className="text-white no-underline hover:font-bold transition" to="/">Home</Link>
          </li>
          <li>
            <Link className="text-white no-underline hover:font-bold transition" to="/portfolio">Portfolio</Link>
          </li>
          <li>
            <Link className="text-white no-underline hover:font-bold transition" to="/about">About</Link>
          </li>
          <li>
            <Link className="text-white no-underline hover:font-bold transition" to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-white focus:outline-none"
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={
                isOpen
                  ? "M6 18L18 6M6 6l12 12" 
                  : "M4 6h16M4 12h16M4 18h16" 
              }
            />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <ul className="md:hidden bg-gradient-to-r from-blue-500 to-purple-600 text-white flex flex-col space-y-2 px-6 py-4 transition-all duration-300 ease-in-out">
          <li>
            <Link
              className="text-white no-underline hover:font-bold transition"
              to="/"
              onClick={closeMenu}
            >
              Home
            </Link>
          </li>
          <li>
            <Link
              className="text-white no-underline hover:font-bold transition"
              to="/portfolio"
              onClick={closeMenu}
            >
              Portfolio
            </Link>
          </li>
          <li>
            <Link
              className="text-white no-underline hover:font-bold transition"
              to="/about"
              onClick={closeMenu}
            >
              About
            </Link>
          </li>
          <li>
            <Link
              className="text-white no-underline hover:font-bold transition"
              to="/contact"
              onClick={closeMenu}
            >
              Contact
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;