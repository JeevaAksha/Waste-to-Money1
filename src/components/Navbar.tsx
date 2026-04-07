import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Recycle, User, LogOut, PlusCircle, LayoutDashboard, Map as MapIcon } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="bg-white border-b border-emerald-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2">
              <Recycle className="h-8 w-8 text-emerald-600" />
              <span className="text-xl font-bold text-emerald-900">Waste2Money</span>
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/" className="text-emerald-700 hover:text-emerald-900 font-medium hidden sm:inline">Home</Link>
            <Link to="/map" className="text-emerald-700 hover:text-emerald-900 flex items-center gap-1">
              <MapIcon className="h-5 w-5" />
              <span className="hidden sm:inline">Explore</span>
            </Link>
            {user ? (
              <>
                <Link to="/create" className="text-emerald-700 hover:text-emerald-900 flex items-center gap-1">
                  <PlusCircle className="h-5 w-5" />
                  <span className="hidden sm:inline">Sell</span>
                </Link>
                <Link to="/dashboard" className="text-emerald-700 hover:text-emerald-900 flex items-center gap-1">
                  <LayoutDashboard className="h-5 w-5" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>
                <div className="h-8 w-px bg-emerald-100 mx-2" />
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <User className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-medium text-emerald-900 hidden sm:inline">{user.name}</span>
                  <button onClick={handleLogout} className="text-gray-500 hover:text-red-600 transition-colors">
                    <LogOut className="h-5 w-5" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-emerald-700 hover:text-emerald-900 font-medium">Login</Link>
                <Link to="/register" className="bg-emerald-600 text-white px-4 py-2 rounded-lg hover:bg-emerald-700 transition-colors">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
