import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
  <footer className="fixed bottom-0 left-0 w-full bg-gradient-to-r from-gray-900 via-indigo-900 to-gray-800 text-white border-t">
    <div className="container py-4 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="text-sm opacity-90">© {new Date().getFullYear()} ProShop. All rights reserved.</div>

      <div className="flex items-center gap-4">
        <Link to="/" className="text-sm hover:text-yellow-300 transition">Home</Link>
        <Link to="/cart" className="text-sm hover:text-yellow-300 transition">Cart</Link>
        <Link to="/login" className="text-sm hover:text-yellow-300 transition">Login</Link>
        <Link to="/register" className="text-sm hover:text-yellow-300 transition">Register</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
