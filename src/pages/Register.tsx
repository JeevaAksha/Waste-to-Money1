import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Recycle, User, Mail, Lock, MapPin, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import MapComponent from '../components/MapComponent';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'hybrid',
    location: { lat: 20.5937, lng: 78.9629 }
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('token')) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (res.ok) {
        navigate('/login');
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center p-4 bg-emerald-50/30">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl shadow-emerald-100/50 overflow-hidden border border-emerald-100 p-8">
        <div className="text-center mb-8">
          <div className="bg-emerald-100 h-12 w-12 rounded-xl flex items-center justify-center mx-auto mb-4">
            <Recycle className="h-6 w-6 text-emerald-600" />
          </div>
          <h1 className="text-2xl font-bold text-emerald-900">Sign Up for Waste2Money</h1>
          <p className="text-gray-500 mt-1 text-sm">Start trading waste for value today</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-100 text-red-600 p-3 rounded-xl mb-6 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <p className="text-xs font-medium">{error}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-xs font-semibold text-emerald-900 mb-1 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  required
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-emerald-900 mb-1 uppercase tracking-wider">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="email"
                  required
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-900 mb-1 uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type={showPassword ? "text" : "password"}
                required
                className="w-full pl-9 pr-10 py-2 text-sm rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-emerald-600 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-emerald-900 mb-1 uppercase tracking-wider">Base Location</label>
            <div className="space-y-3">
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
                <input
                  type="text"
                  required
                  className="w-full pl-9 pr-4 py-2 text-sm rounded-xl border border-emerald-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  placeholder="Enter your address"
                  value={formData.location.address || ''}
                  onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-emerald-100"
          >
            {loading ? 'Signing Up...' : 'Sign Up'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <p className="text-center mt-6 text-xs text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-600 font-bold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
