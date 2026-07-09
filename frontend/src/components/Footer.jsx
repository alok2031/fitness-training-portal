// components/Footer.jsx - Page footer

import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold mb-2">💪 FitPortal</h3>
            <p className="text-blue-200 text-sm">
              Your personalized fitness companion. Train smarter, not harder.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold mb-2">Quick Links</h4>
            <ul className="space-y-1 text-blue-200 text-sm">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/login" className="hover:text-white">Login</Link></li>
              <li><Link to="/register" className="hover:text-white">Sign Up</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-2">Contact</h4>
            <p className="text-blue-200 text-sm">Email: fitportal@example.com</p>
            <p className="text-blue-200 text-sm">Phone: +91 9876543210</p>
          </div>
        </div>

        <div className="border-t border-blue-700 mt-6 pt-4 text-center text-blue-300 text-sm">
          © {new Date().getFullYear()} FitPortal. Built as a B.Tech Mini Project.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
