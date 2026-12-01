import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import useAuthStore from '../store/authStore';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { register, isLoading } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    const { confirmPassword, ...data } = form;
    const success = await register(data);
    if (success) navigate('/');
  };

  return (
    <>
      <Helmet>
        <title>Register — Rajeshahi</title>
      </Helmet>
      <div className="min-h-screen bg-cream flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md">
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
            <h2 className="text-xl font-bold text-maroon mb-1 tracking-wide">Create Account</h2>
            <p className="text-sm text-gray-500 mb-6">Join the Rajeshahi royal family</p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm px-4 py-3 mb-4">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
                  placeholder="Your full name"
                />
              </div>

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
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  pattern="[6-9][0-9]{9}"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
                  placeholder="10-digit mobile number"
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
                    placeholder="Minimum 6 characters"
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

              <div>
                <label className="text-xs font-bold text-maroon tracking-widest uppercase block mb-1">Confirm Password</label>
                <input
                  type="password"
                  required
                  value={form.confirmPassword}
                  onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:border-gold text-maroon"
                  placeholder="Re-enter password"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-maroon text-gold py-3 font-bold tracking-widest uppercase text-sm hover:bg-maroon-dark transition-colors disabled:opacity-60"
              >
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Already have an account?{' '}
                <Link to="/login" className="text-gold font-semibold hover:text-maroon transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
