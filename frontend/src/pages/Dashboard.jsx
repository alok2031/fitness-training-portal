// pages/Dashboard.jsx - User dashboard overview

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Small stat card component
const StatCard = ({ label, value, color, icon }) => (
  <div className={`card border-l-4 ${color}`}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-bold text-gray-800 mt-1">{value ?? '—'}</p>
      </div>
      <span className="text-3xl">{icon}</span>
    </div>
  </div>
);

const Dashboard = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [progressCount, setProgressCount] = useState(0);
  const [todayWorkouts, setTodayWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);

  const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const today = days[new Date().getDay()];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch full profile
        const { data: profileData } = await api.get('/auth/me');
        setProfile(profileData);

        // Fetch progress count
        const { data: progressData } = await api.get('/progress');
        setProgressCount(progressData.length);

        // Fetch today's workouts from schedule
        try {
          const { data: schedData } = await api.get('/schedule');
          setTodayWorkouts(schedData.schedule[today] || []);
        } catch {
          setTodayWorkouts([]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [today]);

  // BMI category helper
  const getBmiCategory = (bmi) => {
    if (!bmi) return 'N/A';
    if (bmi < 18.5) return 'Underweight';
    if (bmi < 25) return 'Normal';
    if (bmi < 30) return 'Overweight';
    return 'Obese';
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen text-blue-600 text-xl">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {/* Greeting */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Hello, {profile?.name || user?.name}! 👋
        </h1>
        <p className="text-gray-500 mb-8">Here's your fitness overview for today ({today.charAt(0).toUpperCase() + today.slice(1)}).</p>

        {/* Stats row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard label="Current Weight" value={profile?.weight ? `${profile.weight} kg` : null} color="border-blue-500" icon="⚖️" />
          <StatCard label="BMI" value={profile?.bmi ? `${profile.bmi} (${getBmiCategory(profile.bmi)})` : null} color="border-green-500" icon="📊" />
          <StatCard label="Fitness Goal" value={profile?.fitnessGoal?.replace('_', ' ')} color="border-purple-500" icon="🎯" />
          <StatCard label="Progress Entries" value={progressCount} color="border-yellow-500" icon="📝" />
        </div>

        {/* Today's Workouts */}
        <div className="card mb-8">
          <h2 className="text-lg font-semibold text-blue-700 mb-4">Today's Workouts</h2>
          {todayWorkouts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {todayWorkouts.map((w) => (
                <div key={w._id} className="border border-blue-100 rounded-lg p-4 bg-blue-50">
                  <p className="font-semibold text-gray-800">{w.name}</p>
                  <p className="text-sm text-gray-500">{w.category} · {w.duration} min · 🔥 {w.caloriesBurned} kcal</p>
                  <p className="text-sm text-gray-600 mt-1">{w.description}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">
              No workouts scheduled for today. <Link to="/schedule" className="text-blue-600 hover:underline">Generate your schedule</Link>.
            </p>
          )}
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { to: '/profile', label: 'Edit Profile', icon: '👤' },
            { to: '/workouts', label: 'All Workouts', icon: '🏋️' },
            { to: '/schedule', label: 'My Schedule', icon: '📅' },
            { to: '/progress', label: 'Track Progress', icon: '📈' },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="card text-center hover:shadow-lg transition hover:border-blue-300 border border-transparent"
            >
              <div className="text-3xl mb-2">{link.icon}</div>
              <p className="font-medium text-blue-700">{link.label}</p>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
