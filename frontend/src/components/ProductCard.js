import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const addToCartHandler = () => addToCart(product, 1);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
  whileHover={{ scale: 1.03, rotate: -0.5, boxShadow: '0 12px 40px rgba(0,0,0,0.14)' }}
      transition={{ duration: 0.25 }}
  className="bg-white rounded-xl p-4 border border-gray-100"
    >
      <Link to={`/product/${product._id}`} className="block overflow-hidden rounded">
        <img src={product.image} alt={product.name} className="w-full h-44 object-cover rounded transform transition-transform duration-300 hover:scale-105" />
      </Link>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <Link to={`/product/${product._id}`} className="block font-semibold text-gray-800 hover:text-indigo-600">{product.name}</Link>
          <div className="inline-flex items-center gap-2 text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded">{product.rating} ★</div>
        </div>
        <div className="text-sm text-gray-500 mt-1">{product.numReviews} reviews</div>
        <div className="text-2xl font-extrabold text-pink-600 mt-2">${product.price}</div>
        <button onClick={addToCartHandler} disabled={product.countInStock === 0} className="mt-3 w-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white py-2 rounded-xl shadow-lg hover:scale-102 disabled:opacity-50">Add To Cart</button>
        <div className="mt-2 flex items-center justify-between">
          <Link to={`/product/${product._id}`} className="text-sm text-gray-600 hover:text-indigo-600">View</Link>
          <Link to="/" className="text-sm text-pink-500 hover:underline">Home</Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
