import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cartItems, addToCart, removeFromCart } = useCart();

  const removeFromCartHandler = (id) => removeFromCart(id);
  const navigate = useNavigate();
  const { user } = useAuth();

  const checkoutHandler = () => {
    if (!user) return navigate('/login?redirect=/checkout');
    navigate('/checkout');
  };

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <h1 className="text-2xl font-bold">Shopping Cart</h1>
        {cartItems.length === 0 ? (
          <div>
            Your cart is empty <Link to='/'>Go Back</Link>
          </div>
        ) : (
          <div className="space-y-4 mt-4">
            {cartItems.map((item) => (
              <div key={item._id} className="flex items-center gap-4 p-4 bg-white rounded shadow">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded" />
                <div className="flex-1">
                  <Link to={`/product/${item._id}`} className="font-semibold text-gray-800">{item.name}</Link>
                  <div className="text-sm text-gray-600">${item.price}</div>
                </div>
                <select value={item.qty} onChange={(e) => addToCart(item, Number(e.target.value))} className="border rounded p-1">
                  {[...Array(item.countInStock).keys()].map((x) => (
                    <option key={x + 1} value={x + 1}>{x + 1}</option>
                  ))}
                </select>
                <button onClick={() => removeFromCartHandler(item._id)} className="text-red-500">Remove</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold">Order Summary</h2>
        <div className="mt-2">Items: {cartItems.reduce((acc, item) => acc + item.qty, 0)}</div>
        <div className="mt-2">Subtotal: ${itemsPrice.toFixed(2)}</div>
        <button onClick={checkoutHandler} disabled={cartItems.length === 0} className="mt-4 w-full bg-indigo-600 text-white py-2 rounded">Proceed To Checkout</button>
        <div className="mt-3 text-center">
          <a href="/" className="text-sm text-indigo-600">Continue shopping</a>
        </div>
      </div>
    </div>
  );
};

export default Cart;