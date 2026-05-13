import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import axios from 'axios';

const Login = () => {
  const { backendUrl, setToken, fetchUserData } = useContext(AppContext);
  const [isSignUp, setIsSignUp] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('user');
  const [password, setPassword] = useState('');

  const submitForm = async (e) => {
    e.preventDefault();

    try {
      if (isSignUp) {
        if (!name || !role || !password || !email || !phone) {
          toast.error("Missing Details");
          return;
        }

        const { data } = await axios.post(`${backendUrl}user/register`, { name, role, password, email, phone });

        if (data.success) {
          toast.success(data.message);
          setName('');
          setEmail('');
          setPhone('');
          setRole('user');
          setPassword('');
        } else {
          toast.error(data.message);
        }
      } else {
        if (!role || !password || !phone) {
          toast.error("Missing Details");
          return;
        }

        const { data } = await axios.post(`${backendUrl}user/login`, { phone, role, password });

        if (data.success) {
          localStorage.setItem("token", data.data);
          setToken(data.data); 
          await fetchUserData();  
          toast.success(data.message);
          setRole('');
          setPassword('');
          setPhone('');
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center w-full bg-gradient-to-br from-green-50 via-white to-green-100 p-6 relative overflow-hidden">
      
      {/* Decorative background blobs */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-200/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-200/30 rounded-full blur-3xl pointer-events-none" />

      <form 
        onSubmit={submitForm} 
        className="relative z-10 flex flex-col gap-5 px-8 py-10 w-full max-w-md bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl shadow-green-100/50 border border-green-50"
      >
        {/* Header Section */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 rounded-full mb-4 shadow-inner">
            <span className="text-3xl">{isSignUp ? '✨' : '🔐'}</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-800">
            {isSignUp ? (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Create Account</span>
            ) : (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Welcome Back</span>
            )}
          </h2>
          <p className="text-gray-500 text-sm mt-2 font-medium">
            {isSignUp ? 'Join our dairy network today' : 'Log in to access your dashboard'}
          </p>
        </div>

        {/* Input Fields */}
        <div className="space-y-4">
          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-gray-600 pl-1">Full Name</label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Enter your name"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 outline-none rounded-xl text-gray-800 font-medium placeholder-gray-400 focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
              />
            </div>
          )}

          {isSignUp && (
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-bold text-gray-600 pl-1">Email Address</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="name@example.com"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 outline-none rounded-xl text-gray-800 font-medium placeholder-gray-400 focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-gray-600 pl-1">Phone Number</label>
            <input
              onChange={(e) => setPhone(e.target.value)}
              value={phone}
              type="tel"
              placeholder="Enter phone number"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 outline-none rounded-xl text-gray-800 font-medium placeholder-gray-400 focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-gray-600 pl-1">Account Type</label>
            <select
              onChange={(e) => setRole(e.target.value)}
              value={role}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 outline-none rounded-xl text-gray-800 font-medium cursor-pointer focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all appearance-none"
            >
              <option value="user">Standard User</option>
              <option value="seller">Seller / Vendor</option>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-bold text-gray-600 pl-1">Password</label>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 outline-none rounded-xl text-gray-800 font-medium placeholder-gray-400 focus:bg-white focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100 transition-all"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-4">
          <button
            type="submit"
            className="w-full py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white font-bold text-lg rounded-xl shadow-lg shadow-emerald-200 transform transition-all hover:scale-[1.02] active:scale-[0.98] outline-none focus:ring-4 focus:ring-emerald-100"
          >
            {isSignUp ? 'Create Account' : 'Secure Login'}
          </button>
        </div>

        {/* Toggle State Footer */}
        <div className="mt-4 text-center">
          {isSignUp ? (
            <p className="text-gray-500 font-medium text-sm">
              Already have an account?{' '}
              <span 
                onClick={() => setIsSignUp(false)} 
                className="text-emerald-600 hover:text-emerald-500 font-bold cursor-pointer transition-colors underline decoration-2 underline-offset-4 decoration-emerald-200 hover:decoration-emerald-500"
              >
                Log in here
              </span>
            </p>
          ) : (
            <p className="text-gray-500 font-medium text-sm">
              Don't have an account?{' '}
              <span 
                onClick={() => setIsSignUp(true)} 
                className="text-emerald-600 hover:text-emerald-500 font-bold cursor-pointer transition-colors underline decoration-2 underline-offset-4 decoration-emerald-200 hover:decoration-emerald-500"
              >
                Sign up now
              </span>
            </p>
          )}
        </div>
      </form>
    </div>
  );
};

export default Login;