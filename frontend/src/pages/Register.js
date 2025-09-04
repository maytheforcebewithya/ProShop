import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FormContainer from '../components/FormContainer';
import { registerUser, setAuthToken } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState(null);
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();

  const redirect = location.search ? location.search.split('=')[1] : '/';

  const { setUser } = useAuth();

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) navigate(redirect);
  }, [navigate, redirect]);

  const submitHandler = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) setMessage('Passwords do not match');
    else {
      try {
  const { data } = await registerUser({ name, email, password });
  localStorage.setItem('userInfo', JSON.stringify(data));
  setAuthToken(data.token);
  setUser(data);
  navigate(redirect);
      } catch (error) {
        setError(error.response && error.response.data.message ? error.response.data.message : error.message);
      }
    }
  };

  return (
    <FormContainer>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <h1 className="text-2xl font-bold">Register</h1>
        {message && <div className="text-sm text-red-600">{message}</div>}
        {error && <div className="text-sm text-red-600">{error}</div>}

        <form onSubmit={submitHandler} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input type="text" placeholder="Enter name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Confirm Password</label>
            <input type="password" placeholder="Confirm password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded">Register</button>
          </div>
        </form>

        <div className="text-sm">
          Have an Account? <Link to={redirect ? `/login?redirect=${redirect}` : '/login'} className="text-indigo-600">Login</Link>
        </div>
      </motion.div>
    </FormContainer>
  );
};

export default Register;