import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf } from 'lucide-react';

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    if (email && password) {
      login(email);
      // If email contains "admin", redirect to admin, else shop
      if (email.includes('admin')) {
        navigate('/admin');
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="min-h-screen bg-earth-beige flex items-center justify-center p-4">
      <div className="bg-earth-clay w-full max-w-md p-8 rounded-2xl shadow-xl border border-earth-stone/50">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-plant-tint text-plant-primary mb-4">
            <Leaf className="h-6 w-6" />
          </div>
          <h1 className="text-3xl font-serif font-bold text-earth-brown">Welcome Back</h1>
          <p className="text-earth-brown/60 text-sm mt-2">Log in to manage your garden.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-earth-brown mb-2">Email Address</label>
            <input 
              type="email" 
              required
              className="w-full px-4 py-3 rounded-lg border border-earth-stone focus:ring-2 focus:ring-plant-primary focus:border-plant-primary outline-none transition bg-white"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-earth-brown mb-2">Password</label>
            <input 
              type="password" 
              required
              className="w-full px-4 py-3 rounded-lg border border-earth-stone focus:ring-2 focus:ring-plant-primary focus:border-plant-primary outline-none transition bg-white"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex items-center justify-between text-sm">
             <label className="flex items-center gap-2 cursor-pointer">
               <input type="checkbox" className="rounded text-plant-primary focus:ring-plant-primary" />
               <span className="text-earth-brown/80">Remember me</span>
             </label>
             <a href="#" className="text-plant-primary hover:underline font-medium">Forgot password?</a>
          </div>

          <button 
            type="submit" 
            className="w-full bg-plant-primary text-white font-bold py-3 rounded-xl hover:bg-plant-dark transition shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-earth-brown/60">
          Don't have an account? <a href="#" className="text-plant-primary font-bold hover:underline">Sign up</a>
        </div>
        
        <div className="mt-6 p-4 bg-floral-yellow/10 text-earth-brown text-xs rounded border border-floral-yellow/30">
           Tip: Use <b>admin@plantzon.com</b> to access the Admin Dashboard.
        </div>
      </div>
    </div>
  );
};

export default Login;