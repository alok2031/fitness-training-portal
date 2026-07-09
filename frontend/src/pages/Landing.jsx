// pages/Landing.jsx - Public landing page

import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Landing = () => {
  const features = [
    {
      icon: '🏋️',
      title: 'Personalized Workouts',
      desc: 'Get a weekly workout plan tailored to your fitness goal and current level.',
    },
    {
      icon: '📊',
      title: 'Progress Tracking',
      desc: 'Log your weight and BMI over time and visualize your fitness journey.',
    },
    {
      icon: '📅',
      title: 'Weekly Schedule',
      desc: 'Auto-generated weekly schedule based on your fitness profile.',
    },
    {
      icon: '👤',
      title: 'Fitness Profile',
      desc: 'Store your stats like age, height, weight, BMI, and fitness goal.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white py-20 px-4 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Your Personal Fitness Portal
        </h1>
        <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Train smarter with personalized workout schedules, progress tracking,
          and a community of fitness enthusiasts.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Link to="/register" className="bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition text-lg">
            Get Started Free
          </Link>
          <Link to="/login" className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700 transition text-lg">
            Login
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">Why FitPortal?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <div key={i} className="card text-center hover:shadow-lg transition">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="text-lg font-semibold mb-2 text-blue-700">{f.title}</h3>
                <p className="text-gray-600 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 bg-blue-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">About FitPortal</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            FitPortal is a full-stack fitness web application built using the MERN stack.
            It helps users manage their fitness journey with personalized schedules,
            progress charts, and a clean, easy-to-use dashboard. Built as a B.Tech
            mini project to demonstrate real-world web development skills.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 px-4 bg-white">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Contact Us</h2>
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
            <input type="text" placeholder="Your Name" className="input-field" required />
            <input type="email" placeholder="Your Email" className="input-field" required />
            <textarea placeholder="Your Message" rows={4} className="input-field" required />
            <button type="submit" className="btn-primary w-full text-lg">Send Message</button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
