import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './index.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AddProduct from './pages/AddProduct';
import Checkout from './pages/Checkout';
import Cart from './components/Cart';
import MyOrders from './pages/MyOrders';
import ProductDetails from './pages/ProductDetails';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './components/ToastContext';

// TailwindCSS is used for styling now

function App() {
  return (
    <CartProvider>
      <AuthProvider>
        <ToastProvider>
          <Router>
          <Header />
          <main className='py-8 min-h-[calc(100vh-160px)] bg-gradient-to-b from-gray-50 to-white'>
            <div className='container max-w-6xl px-4'>
              <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />
                <Route path='/admin/addproduct' element={<AddProduct />} />
                <Route path='/product/:id' element={<ProductDetails />} />
                <Route path='/checkout' element={<Checkout />} />
                <Route path='/cart' element={<Cart />} />
                <Route path='/orders' element={<MyOrders />} />
              </Routes>
            </div>
          </main>
          <Footer />
          </Router>
        </ToastProvider>
      </AuthProvider>
    </CartProvider>
  );
}

export default App;