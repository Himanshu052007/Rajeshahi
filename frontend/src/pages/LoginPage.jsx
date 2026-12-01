import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import useAuthStore from '../store/authStore';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(form);
    if (success) navigate('/');
  };

  return (
    <>
      <Helmet>
        <title>Login — Rajeshahi</title>
      </Helmet>
      <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/">
              <h1
                className="text-4xl font-bold text-maroon"
                style={{ fontFamily: 'Noto Serif Devanagari, serif' }}
              >
                राजेशाही
              </h1>
              <p className="text-xs tracking-[0.3em] text-gold uppercase">Tradition. Elegance. Royalty.</p>
            </Link>
          </div>

          <div className="bg-white border border-gold/20 p-8">
            <h2 className="text-xl font-bold text-maroon mb-1 tracking-wide">Welcome Back</h2>
            <p className="text-sm text-gray-500 mb-6">Sign in to your Rajeshahi account</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon pr-12"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-maroon"
                  >
                    {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-maroon text-gold py-3 font-bold tracking-widest uppercase text-sm hover:bg-maroon-dark transition-colors disabled:opacity-60"
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Don't have an account?{' '}
                <Link to="/register" className="text-gold font-semibold hover:text-maroon transition-colors">
                  Create one
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
