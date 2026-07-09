// pages/Schedule.jsx - Weekly workout schedule

import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const Schedule = () => {
  const [schedule, setSchedule] = useState(null);
  const [planSummary, setPlanSummary] = useState('');
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState('');

  const fetchSchedule = async () => {
    try {
      const { data } = await api.get('/schedule');
      setSchedule(data.schedule);
      setPlanSummary(data.planSummary);
    } catch {
      setSchedule(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSchedule(); }, []);

  const handleGenerate = async () => {
    setGenerating(true);
    setMessage('');
    try {
      const { data } = await api.post('/schedule/generate');
      setMessage(data.message);
      setPlanSummary(data.planSummary);
      // Refetch to get populated schedule
      await fetchSchedule();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to generate schedule. Make sure your profile is complete.');
    } finally {
      setGenerating(false);
    }
  };

  const todayName = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'][new Date().getDay()];

  if (loading) return <div className="flex items-center justify-center min-h-screen text-blue-600">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Weekly Workout Schedule</h1>
          <button onClick={handleGenerate} disabled={generating} className="btn-primary">
            {generating ? 'Generating...' : '🔄 Generate My Schedule'}
          </button>
        </div>

        {message && <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg mb-4 text-sm">{message}</div>}

        {/* Plan summary */}
        {planSummary && (
          <div className="card mb-6 bg-blue-50 border border-blue-200">
            <h2 className="text-blue-700 font-semibold mb-2">Your Plan</h2>
            <pre className="text-sm text-gray-700 whitespace-pre-wrap font-sans">{planSummary}</pre>
          </div>
        )}

        {/* Weekly schedule grid */}
        {!schedule ? (
          <div className="card text-center py-12">
            <p className="text-gray-500 text-lg">No schedule found.</p>
            <p className="text-gray-400 mt-1">Complete your profile and click "Generate My Schedule".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {DAYS.map((day) => {
              const isToday = day === todayName;
              const workouts = schedule[day] || [];
              return (
                <div
                  key={day}
                  className={`card ${isToday ? 'border-2 border-blue-500 bg-blue-50' : ''}`}
                >
                  <h3 className={`font-bold mb-3 capitalize ${isToday ? 'text-blue-700' : 'text-gray-700'}`}>
                    {day} {isToday && <span className="text-xs bg-blue-600 text-white px-2 py-0.5 rounded-full ml-1">Today</span>}
                  </h3>

                  {workouts.length === 0 ? (
                    <p className="text-sm text-gray-400 italic">Rest Day 😴</p>
                  ) : (
                    <ul className="space-y-2">
                      {workouts.map((w) => (
                        <li key={w._id} className="bg-white border border-gray-200 rounded-lg p-2">
                          <p className="text-sm font-medium text-gray-800">{w.name}</p>
                          <p className="text-xs text-gray-500">{w.duration} min · 🔥 {w.caloriesBurned} kcal</p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Schedule;
