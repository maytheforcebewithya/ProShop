import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Auth endpoints
export const loginUser = (userData) => API.post('/auth/login', userData);
export const registerUser = (userData) => API.post('/auth/register', userData);

// Product endpoints
export const getProducts = (keyword = '', pageNumber = '') =>
  API.get(`/products?keyword=${keyword}&pageNumber=${pageNumber}`);
export const getProduct = (id) => API.get(`/products/${id}`);

export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const addProductReview = (id, review) => API.post(`/products/${id}/review`, review);
export const updateProductReview = (id, reviewId, review) => API.put(`/products/${id}/review/${reviewId}`, review);
export const deleteProductReview = (id, reviewId) => API.delete(`/products/${id}/review/${reviewId}`);

// Set auth token
export const setAuthToken = (token) => {
  if (token) {
    API.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  } else {
    delete API.defaults.headers.common['Authorization'];
  }
};

export default API;