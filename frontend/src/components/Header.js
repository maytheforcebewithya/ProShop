import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { cartItems } = useCart();
  const { user, setUser } = useAuth();
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef(null);

  const logoutHandler = () => {
    setShowMenu(false);
    localStorage.removeItem('userInfo');
    setUser(null);
    window.location.href = '/';
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 text-white shadow-lg"
    >
      <div className="container flex items-center justify-between py-4">
        <Link to="/" className="text-2xl font-extrabold tracking-tight flex items-center gap-3">
          <motion.span whileTap={{ scale: 0.95 }} className="bg-white/20 rounded-full p-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h18v4H3z" />
            </svg>
          </motion.span>
          <span className="text-white">ProShop</span>
        </Link>

        <nav className="flex items-center gap-4">
          <div className="hidden md:flex items-center bg-white/10 rounded-md px-2 py-1">
            <input placeholder="Search products..." className="bg-transparent placeholder-white text-white text-sm outline-none px-2" />
            <button className="text-white/90 px-2">🔍</button>
          </div>
          <motion.div whileHover={{ y: -2 }} className="hidden md:block">
            <Link to="/" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">Home</Link>
          </motion.div>

          <motion.div whileHover={{ y: -2 }}>
            <Link to="/cart" className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path d="M16 11V7a4 4 0 10-8 0v4H5a1 1 0 00-.894 1.447l2 4A1 1 0 007 18h6a1 1 0 00.894-1.553l-2-4A1 1 0 0011 11h5z" />
              </svg>
              <span className="hidden sm:inline">Cart</span>
              {cartItems.length > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-indigo-800 bg-yellow-300 rounded-full"
                >
                  {cartItems.reduce((acc, item) => acc + item.qty, 0)}
                </motion.span>
              )}
            </Link>
          </motion.div>

      {user ? (
            <div className="relative" ref={menuRef}>
        <motion.button onClick={() => setShowMenu((s) => !s)} whileHover={{ scale: 1.02 }} className="px-3 py-2 rounded-md text-sm font-medium bg-white/10">{user.name}</motion.button>
              {showMenu && (
                <div className="absolute right-0 mt-2 w-44 bg-white/95 text-gray-800 rounded shadow py-2">
                  <Link to="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100">Profile</Link>
                  <Link to="/orders" className="block px-4 py-2 text-sm hover:bg-gray-100">My Orders</Link>
                  <button onClick={logoutHandler} className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100">Logout</button>
                </div>
              )}
            </div>
      ) : (
            <motion.div whileHover={{ scale: 1.02 }}>
              <Link to="/login" className="px-3 py-2 rounded-md text-sm font-medium bg-white/10">Sign In</Link>
            </motion.div>
          )}

      {!user && (
            <motion.div whileHover={{ scale: 1.02 }}>
              <Link to="/register" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-white/10">Register</Link>
            </motion.div>
          )}

      {user && user.isAdmin && (
            <motion.div whileHover={{ scale: 1.02 }}>
              <Link to="/admin/addproduct" className="px-3 py-2 rounded-md text-sm font-medium bg-white/10">Add Product</Link>
            </motion.div>
          )}
        </nav>
      </div>
    </motion.header>
  );
};

export default Header;