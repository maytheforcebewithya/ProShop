import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import FormContainer from '../components/FormContainer';
import { motion } from 'framer-motion';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const [shippingAddress, setShippingAddress] = useState({ address: '', city: '', postalCode: '', country: '' });
  const [paymentMethod, setPaymentMethod] = useState('PayPal');

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shippingPrice = itemsPrice > 100 ? 0 : 100;
  const taxPrice = 0.15 * itemsPrice;
  const totalPrice = itemsPrice + shippingPrice + taxPrice;

  const navigate = useNavigate();
  const { user } = useAuth();

  const submitHandler = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/login?redirect=/checkout');

    const orderItems = cartItems.map((i) => ({
      name: i.name,
      qty: i.qty,
      image: i.image,
      price: i.price,
      product: i._id,
    }));

    try {
      const { data } = await API.post('/orders', {
        orderItems,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        totalPrice,
      });

      clearCart();
      // After placing order, redirect to My Orders so it appears in list
      navigate('/orders');
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Order failed';
      alert(msg);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <FormContainer>
          <h1 className="text-2xl font-bold">Checkout</h1>
          <form onSubmit={submitHandler} className="space-y-4 mt-4">
            <div>
              <h2 className="font-semibold">Shipping</h2>
              <input type="text" placeholder="Address" value={shippingAddress.address} required onChange={(e) => setShippingAddress({ ...shippingAddress, address: e.target.value })} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
              <input type="text" placeholder="City" value={shippingAddress.city} required onChange={(e) => setShippingAddress({ ...shippingAddress, city: e.target.value })} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
              <input type="text" placeholder="Postal Code" value={shippingAddress.postalCode} required onChange={(e) => setShippingAddress({ ...shippingAddress, postalCode: e.target.value })} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
              <input type="text" placeholder="Country" value={shippingAddress.country} required onChange={(e) => setShippingAddress({ ...shippingAddress, country: e.target.value })} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
            </div>

            <div>
              <h2 className="font-semibold">Payment Method</h2>
              <div className="flex gap-4 mt-2">
                <label className="flex items-center"><input type="radio" name="paymentMethod" value="PayPal" checked={paymentMethod==='PayPal'} onChange={(e)=>setPaymentMethod(e.target.value)} className="mr-2"/>PayPal or Credit Card</label>
                <label className="flex items-center"><input type="radio" name="paymentMethod" value="Stripe" checked={paymentMethod==='Stripe'} onChange={(e)=>setPaymentMethod(e.target.value)} className="mr-2"/>Stripe</label>
              </div>
            </div>

            <button type="submit" className="bg-indigo-600 text-white py-2 rounded">Place Order</button>
          </form>
        </FormContainer>
      </div>

      <div className="bg-white p-4 rounded shadow">
  <h2 className="font-semibold">Order Summary</h2>
        <div className="mt-2">Items: {cartItems.reduce((acc, item) => acc + item.qty, 0)}</div>
        <div className="mt-2">Items Price: ${itemsPrice.toFixed(2)}</div>
        <div className="mt-2">Shipping: ${shippingPrice.toFixed(2)}</div>
        <div className="mt-2">Tax: ${taxPrice.toFixed(2)}</div>
        <div className="mt-2 font-bold">Total: ${totalPrice.toFixed(2)}</div>
        <div className="mt-3 space-y-3 text-center">
          <a href="/" className="text-sm text-indigo-600">Back to Home</a>

          {/* Navigation button to the Add Product page (admin) */}
          <motion.div whileHover={{ scale: 1.03 }}>
            <Link to="/admin/addproduct" className="inline-block bg-gradient-to-r from-indigo-600 to-pink-500 text-white px-4 py-2 rounded shadow">Add Product</Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;