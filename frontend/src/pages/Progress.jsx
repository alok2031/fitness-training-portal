// pages/Progress.jsx - Progress tracking with charts

import React, { useEffect, useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Progress = () => {
  const [entries, setEntries] = useState([]);
  const [weight, setWeight] = useState('');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  const fetchProgress = async () => {
    try {
      const { data } = await api.get('/progress');
      setEntries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProgress(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setMessage('');
    try {
      await api.post('/progress', { weight: parseFloat(weight), notes });
      setWeight('');
      setNotes('');
      setMessage('Progress logged successfully!');
      fetchProgress();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to log progress.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    try {
      await api.delete(`/progress/${id}`);
      setMessage('Entry deleted.');
      fetchProgress();
    } catch (err) {
      setMessage('Failed to delete entry.');
    }
  };

  // Prepare chart data (oldest to newest)
  const chartData = [...entries].reverse().map((e) => ({
    date: new Date(e.date).toLocaleDateString(),
    Weight: e.weight,
    BMI: e.bmi,
  }));

  if (loading) return <div className="flex items-center justify-center min-h-screen text-blue-600">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Progress Tracker</h1>

        {/* Log new entry form */}
        <div className="card mb-8">
          <h2 className="text-lg font-semibold text-blue-700 mb-4">Log Today's Weight</h2>
          {message && (
            <div className={`px-4 py-2 rounded-lg mb-4 text-sm ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {message}
            </div>
          )}
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="form-label">Weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="input-field"
                placeholder="e.g. 70.5"
                step="0.1"
                min="30"
                max="300"
                required
              />
            </div>
            <div className="flex-1">
              <label className="form-label">Notes (optional)</label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="input-field"
                placeholder="e.g. Feeling great!"
              />
            </div>
            <div className="flex items-end">
              <button type="submit" disabled={submitting} className="btn-primary whitespace-nowrap">
                {submitting ? 'Saving...' : 'Log Progress'}
              </button>
            </div>
          </form>
        </div>

        {/* Charts */}
        {chartData.length > 1 && (
          <div className="card mb-8">
            <h2 className="text-lg font-semibold text-blue-700 mb-4">Weight Over Time</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="Weight" stroke="#2563eb" strokeWidth={2} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="BMI" stroke="#16a34a" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* History table */}
        <div className="card">
          <h2 className="text-lg font-semibold text-blue-700 mb-4">Progress History</h2>
          {entries.length === 0 ? (
            <p className="text-gray-500 text-center py-6">No progress logged yet. Start by adding your weight above!</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="py-2 pr-4 text-gray-600">Date</th>
                    <th className="py-2 pr-4 text-gray-600">Weight (kg)</th>
                    <th className="py-2 pr-4 text-gray-600">BMI</th>
                    <th className="py-2 pr-4 text-gray-600">Notes</th>
                    <th className="py-2 text-gray-600">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((e) => (
                    <tr key={e._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-2 pr-4">{new Date(e.date).toLocaleDateString()}</td>
                      <td className="py-2 pr-4 font-medium">{e.weight}</td>
                      <td className="py-2 pr-4">{e.bmi ?? '—'}</td>
                      <td className="py-2 pr-4 text-gray-500">{e.notes || '—'}</td>
                      <td className="py-2">
                        <button onClick={() => handleDelete(e._id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Progress;
