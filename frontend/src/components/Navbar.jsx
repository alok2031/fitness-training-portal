// components/Navbar.jsx - Navigation bar

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-blue-700 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-xl font-bold tracking-wide">
          💪 FitPortal
        </Link>

        {/* Mobile menu button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d={menuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>

        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-6">
          {user ? (
            <>
              <Link to="/dashboard" className="hover:text-blue-200 transition">Dashboard</Link>
              <Link to="/workouts" className="hover:text-blue-200 transition">Workouts</Link>
              <Link to="/schedule" className="hover:text-blue-200 transition">Schedule</Link>
              <Link to="/progress" className="hover:text-blue-200 transition">Progress</Link>
              <Link to="/profile" className="hover:text-blue-200 transition">Profile</Link>
              {user.role === 'admin' && (
                <Link to="/admin" className="hover:text-yellow-300 transition font-semibold">Admin</Link>
              )}
              <button
                onClick={handleLogout}
                className="bg-white text-blue-700 px-4 py-1 rounded-lg font-medium hover:bg-blue-100 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-blue-200 transition">Login</Link>
              <Link to="/register" className="bg-white text-blue-700 px-4 py-1 rounded-lg font-medium hover:bg-blue-100 transition">
                Sign Up
              </Link>
            </>
          )}
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="md:hidden bg-blue-800 px-4 pb-4 flex flex-col space-y-2">
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Dashboard</Link>
              <Link to="/workouts" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Workouts</Link>
              <Link to="/schedule" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Schedule</Link>
              <Link to="/progress" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Progress</Link>
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="hover:text-blue-200">Profile</Link>
              {user.role === 'admin' && (
                <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-yellow-300">Admin</Link>
              )}
              <button onClick={handleLogout} className="text-left text-red-300 hover:text-red-100">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
