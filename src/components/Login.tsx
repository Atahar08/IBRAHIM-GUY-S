import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, User, Eye, EyeOff } from 'lucide-react';
import { useSalonData } from '../hooks/useSalonData';

interface LoginProps {
  onLogin: (password: string) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const { salonInfo } = useSalonData();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple hardcoded password for demo
      onLogin(password);
    } else {
      setError('Invalid password. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-[#1a1a1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
      >
        <div className="bg-[#D4AF37] p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-white mx-auto mb-4 border-4 border-black overflow-hidden flex items-center justify-center">
            <img src={salonInfo.logoUrl} alt="Logo" className="w-full h-full object-contain" />
          </div>
          <h2 className="text-black font-bold text-2xl uppercase tracking-widest">Admin Login</h2>
          <p className="text-black/60 text-xs font-bold uppercase tracking-widest mt-1">Secure Access Only</p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-gray-400 font-bold flex items-center gap-2">
              <Lock size={14} /> Password
            </label>
            <div className="relative">
              <input 
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                className="w-full bg-white/5 border border-white/10 rounded-sm px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors pr-12"
                placeholder="••••••••"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {error && <p className="text-red-500 text-[10px] uppercase font-bold tracking-widest mt-2">{error}</p>}
          </div>

          <button 
            type="submit"
            className="w-full bg-[#D4AF37] text-black py-4 rounded-sm font-bold uppercase tracking-widest text-sm hover:bg-white transition-all mt-4"
          >
            Access Dashboard
          </button>
          
          <p className="text-center text-gray-600 text-[10px] uppercase tracking-widest">
            Authorized Personnel Only
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;
