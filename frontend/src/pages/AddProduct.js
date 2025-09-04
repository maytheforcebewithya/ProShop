import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import FormContainer from '../components/FormContainer';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastContext';
import { useNavigate } from 'react-router-dom';

const AddProduct = () => {
  const [name, setName] = useState('');
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState('');
  const [countInStock, setCountInStock] = useState(0);
  const [description, setDescription] = useState('');
  const toast = useToast();

  const { user } = useAuth();

  useEffect(() => {
    // token is applied globally by AuthProvider via setAuthToken
  }, [user]);

  const navigate = useNavigate();

//   useEffect(() => {
//     const userInfo = localStorage.getItem('userInfo');
//     if (userInfo) {
//       const data = JSON.parse(userInfo);
//       setAuthToken(data.token);
//     }
//   }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
  const { data } = await API.post('/products', {
        name,
        price,
        image,
        brand,
        category,
        countInStock,
        description,
      });

  toast.push('Product added successfully', 'success');
    // redirect to home so the new product is visible in the list
  // navigate to home with a query param to trigger refresh and surface the new product
  navigate(`/?new=${data._id}`);
      
  // clear fields
      setName('');
      setPrice(0);
      setImage('');
      setBrand('');
      setCategory('');
      setCountInStock(0);
      setDescription('');
    } catch (err) {
  // safe extraction of backend error message
  const errMsg = err?.response?.data?.message || err?.response?.data || err?.message || 'Request failed';
  toast.push(errMsg, 'error');
    }
  };

  return (
    <FormContainer>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <h1 className="text-2xl font-bold">Add Product</h1>
  {/* toasts are global; no inline message here */}
  <form onSubmit={submitHandler} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Price</label>
            <input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Image URL</label>
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="https://...jpg" className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
            {image && (
              <div className="mt-2">
                <span className="text-xs text-gray-500">Preview</span>
                <div className="mt-1 w-full h-40 bg-gray-100 rounded overflow-hidden flex items-center justify-center">
                  <img src={image} alt="preview" onError={(e) => { e.target.src = '/favicon.ico'; }} className="object-contain max-h-full" />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Brand</label>
              <input type="text" value={brand} onChange={(e) => setBrand(e.target.value)} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Category</label>
              <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Count In Stock</label>
            <input type="number" value={countInStock} onChange={(e) => setCountInStock(e.target.value)} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <motion.button whileTap={{ scale: 0.98 }} type="submit" className="w-full bg-gradient-to-r from-indigo-600 to-pink-500 text-white py-2 rounded shadow-lg">Add Product</motion.button>
          </div>
        </form>

        <div className="mt-4">
          <a href="/" className="text-sm text-indigo-600">← Back to Home</a>
        </div>
      </motion.div>
    </FormContainer>
  );
};

export default AddProduct;
