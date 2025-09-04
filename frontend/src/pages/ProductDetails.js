import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import API, { getProduct, addProductReview, updateProductReview, deleteProductReview, deleteProduct as apiDeleteProduct } from '../services/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastContext';
import ConfirmModal from '../components/ConfirmModal';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const { data } = await getProduct(id);
        setProduct(data);
      } catch (err) {
        setError(err?.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    addToCart(product, 1);
    navigate('/cart');
  };

  const deleteHandler = async () => {
    setShowDeleteConfirm(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await apiDeleteProduct(id);
      toast.push('Product deleted', 'success');
      navigate('/');
    } catch (err) {
      toast.push(err?.response?.data?.message || err.message || 'Delete failed', 'error');
    } finally {
      setShowDeleteConfirm(false);
    }
  };

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewLoading, setReviewLoading] = useState(false);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const toast = useToast();

  const submitReview = async () => {
    if (!user) return navigate('/login?redirect=/product/' + id);
    try {
      setReviewLoading(true);
      if (editingReviewId) {
        await updateProductReview(id, editingReviewId, { rating, comment });
        toast.push('Review updated', 'success');
      } else {
        await addProductReview(id, { rating, comment });
        toast.push('Review submitted', 'success');
      }
      // refresh reviews
      const { data } = await getProduct(id);
      setProduct(data);
      setComment('');
      setRating(5);
      setEditingReviewId(null);
    } catch (err) {
      toast.push(err?.response?.data?.message || err.message || 'Review failed', 'error');
    } finally {
      setReviewLoading(false);
    }
  };

  const onEditReview = (r) => {
    setEditingReviewId(r._id);
    setRating(r.rating);
    setComment(r.comment);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const onDeleteReview = async (reviewId) => {
    if (!window.confirm('Delete this review?')) return;
    try {
      await deleteProductReview(id, reviewId);
      toast.push('Review removed', 'success');
      const { data } = await getProduct(id);
      setProduct(data);
    } catch (err) {
      toast.push(err?.response?.data?.message || err.message || 'Delete failed', 'error');
    }
  };

  if (loading) return <div>Loading...</div>;
  if (error) return <div className="text-red-600">{error}</div>;
  if (!product) return <div>Product not found</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-6 rounded-xl shadow-2xl">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <div className="rounded-lg overflow-hidden shadow-inner">
            <img src={product.image} alt={product.name} className="w-full h-96 object-cover" />
          </div>
        </div>
        <div className="md:col-span-2">
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <div className="text-gray-600 mt-2">{product.description}</div>
          <div className="mt-4 flex items-center gap-4">
            <div className="text-2xl font-extrabold text-pink-600 bg-pink-50 px-4 py-2 rounded-lg">${product.price}</div>
            <div className="text-sm text-gray-500">Stock: {product.countInStock}</div>
          </div>
          <div className="mt-4 flex gap-3">
            <motion.button whileTap={{ scale: 0.98 }} onClick={addToCartHandler} disabled={product.countInStock === 0} className="bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-lg">Add To Cart</motion.button>
            {user && user.isAdmin && (
              <button onClick={deleteHandler} className="bg-red-600 text-white px-4 py-2 rounded-lg shadow">Delete Product</button>
            )}
          </div>

          <div className="mt-6">
            <h3 className="text-xl font-semibold">Reviews</h3>
            {product.reviews.length === 0 && <div className="text-sm text-gray-500">No reviews yet</div>}
            <div className="mt-3 space-y-3">
              {product.reviews.map((r) => (
                <div key={r._id} className="border p-3 rounded-lg flex gap-4 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-semibold">{r.name?.charAt(0).toUpperCase() || 'U'}</div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{r.name}</div>
                      <div className="text-sm text-gray-600">{r.rating} ★</div>
                    </div>
                    <div className="mt-1 text-sm text-gray-700">{r.comment}</div>
                    <div className="mt-2 flex gap-3">
                      {user && user._id === r.user && (
                        <>
                          <button className="text-sm text-blue-600" onClick={() => onEditReview(r)}>Edit</button>
                          <button className="text-sm text-red-600" onClick={() => onDeleteReview(r._id)}>Delete</button>
                        </>
                      )}
                      {user && user.isAdmin && !user._id === r.user && (
                        <button className="text-sm text-red-600" onClick={() => onDeleteReview(r._id)}>Delete</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <h4 className="font-semibold">Write a review</h4>
              <div className="mt-2">
                <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="border p-2 rounded">
                  {[5,4,3,2,1].map(n => (<option key={n} value={n}>{n} - {['Excellent','Good','Average','Below average','Poor'][5-n]}</option>))}
                </select>
              </div>
              <textarea value={comment} onChange={(e)=>setComment(e.target.value)} rows={3} className="w-full mt-2 p-2 border rounded" />
              <div className="mt-2">
                <button onClick={submitReview} disabled={reviewLoading} className="bg-green-600 text-white px-4 py-2 rounded">{editingReviewId ? 'Update Review' : 'Submit Review'}</button>
                {editingReviewId && <button onClick={() => { setEditingReviewId(null); setComment(''); setRating(5); }} className="ml-2 px-3 py-2 border rounded">Cancel</button>}
              </div>
            </div>
          </div>
        </div>
      </div>
      {showDeleteConfirm && (
        <ConfirmModal title="Delete Product" message="Are you sure you want to delete this product?" onConfirm={handleConfirmDelete} onCancel={() => setShowDeleteConfirm(false)} />
      )}
    </motion.div>
  );
};

export default ProductDetails;
