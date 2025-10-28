import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <header className="bg-gray-800 text-white shadow-md">
      <div className="w-full  px-4 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">MyApp</h1>
        <nav className="space-x-6">
          <Link to="/" className="hover:text-yellow-400 transition">Home</Link>
          <Link to="/about" className="hover:text-yellow-400 transition">About</Link>
          <Link to="/movies" className="hover:text-yellow-400 transition">Movies</Link>
          <Link to="/contact" className="hover:text-yellow-400 transition">Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
