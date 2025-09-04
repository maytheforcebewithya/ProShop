import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import FormContainer from '../components/FormContainer';
import { loginUser, setAuthToken } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();
  const location = useLocation();
  const redirect = location.search ? location.search.split('=')[1] : '/';

  const { setUser } = useAuth();

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      const { data } = await loginUser({ email, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      setAuthToken(data.token);
      setUser(data);
      navigate(redirect);
    } catch (err) {
      setError(err.response && err.response.data.message ? err.response.data.message : err.message);
    }
  };

  return (
    <FormContainer>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <h1 className="text-2xl font-bold">Sign In</h1>
        {error && <div className="text-sm text-red-600">{error}</div>}

        <form onSubmit={submitHandler} className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700">Email Address</label>
            <input type="email" placeholder="Enter email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <input type="password" placeholder="Enter password" value={password} onChange={(e) => setPassword(e.target.value)} required className="mt-1 block w-full rounded border-gray-200 shadow-sm p-2" />
          </div>

          <div>
            <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded">Sign In</button>
          </div>
        </form>

        <div className="text-sm">
          New Customer? <Link to={redirect ? `/register?redirect=${redirect}` : '/register'} className="text-indigo-600">Register</Link>
        </div>
      </motion.div>
    </FormContainer>
  );
};

export default Login;
