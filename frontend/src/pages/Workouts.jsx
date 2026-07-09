// pages/Workouts.jsx - Browse workouts; Admin can add/edit/delete

import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const defaultForm = {
  name: '', category: 'chest', description: '',
  duration: '', difficulty: 'beginner', caloriesBurned: '',
};

const Workouts = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState('');

  const fetchWorkouts = async () => {
    try {
      const { data } = await api.get('/workouts');
      setWorkouts(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchWorkouts(); }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/workouts/${editId}`, formData);
        setMessage('Workout updated!');
      } else {
        await api.post('/workouts', formData);
        setMessage('Workout added!');
      }
      setFormData(defaultForm);
      setEditId(null);
      setShowForm(false);
      fetchWorkouts();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error saving workout.');
    }
  };

  const handleEdit = (w) => {
    setFormData({
      name: w.name, category: w.category, description: w.description,
      duration: w.duration, difficulty: w.difficulty, caloriesBurned: w.caloriesBurned,
    });
    setEditId(w._id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this workout?')) return;
    try {
      await api.delete(`/workouts/${id}`);
      setMessage('Workout deleted.');
      fetchWorkouts();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Error deleting workout.');
    }
  };

  const difficultyColor = { beginner: 'bg-green-100 text-green-700', intermediate: 'bg-yellow-100 text-yellow-700', advanced: 'bg-red-100 text-red-700' };

  if (loading) return <div className="flex items-center justify-center min-h-screen text-blue-600">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Workouts</h1>
          {isAdmin && (
            <button onClick={() => { setShowForm(!showForm); setEditId(null); setFormData(defaultForm); }} className="btn-primary">
              {showForm ? 'Cancel' : '+ Add Workout'}
            </button>
          )}
        </div>

        {message && <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg mb-4 text-sm">{message}</div>}

        {/* Add/Edit Form (admin only) */}
        {isAdmin && showForm && (
          <form onSubmit={handleSubmit} className="card mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <h2 className="col-span-full text-lg font-semibold text-blue-700">{editId ? 'Edit Workout' : 'Add New Workout'}</h2>
            <div>
              <label className="form-label">Workout Name</label>
              <input name="name" value={formData.name} onChange={handleChange} className="input-field" required />
            </div>
            <div>
              <label className="form-label">Category</label>
              <select name="category" value={formData.category} onChange={handleChange} className="input-field">
                {['chest','back','legs','shoulders','arms','cardio','core','full_body'].map(c => (
                  <option key={c} value={c}>{c.replace('_', ' ')}</option>
                ))}
              </select>
            </div>
            <div className="col-span-full">
              <label className="form-label">Description</label>
              <textarea name="description" value={formData.description} onChange={handleChange} className="input-field" rows={3} required />
            </div>
            <div>
              <label className="form-label">Duration (minutes)</label>
              <input name="duration" type="number" value={formData.duration} onChange={handleChange} className="input-field" required min="1" />
            </div>
            <div>
              <label className="form-label">Difficulty</label>
              <select name="difficulty" value={formData.difficulty} onChange={handleChange} className="input-field">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
            <div>
              <label className="form-label">Calories Burned</label>
              <input name="caloriesBurned" type="number" value={formData.caloriesBurned} onChange={handleChange} className="input-field" required min="1" />
            </div>
            <div className="col-span-full">
              <button type="submit" className="btn-primary">{editId ? 'Update Workout' : 'Add Workout'}</button>
            </div>
          </form>
        )}

        {/* Workout cards grid */}
        {workouts.length === 0 ? (
          <p className="text-gray-500 text-center py-12">No workouts found. {isAdmin && 'Add some above!'}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {workouts.map((w) => (
              <div key={w._id} className="card hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-gray-800">{w.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${difficultyColor[w.difficulty]}`}>
                    {w.difficulty}
                  </span>
                </div>
                <p className="text-sm text-blue-600 mb-2 capitalize">{w.category.replace('_', ' ')}</p>
                <p className="text-sm text-gray-600 mb-3">{w.description}</p>
                <div className="flex gap-4 text-sm text-gray-500">
                  <span>⏱ {w.duration} min</span>
                  <span>🔥 {w.caloriesBurned} kcal</span>
                </div>
                {isAdmin && (
                  <div className="flex gap-2 mt-4">
                    <button onClick={() => handleEdit(w)} className="btn-secondary text-sm px-3 py-1">Edit</button>
                    <button onClick={() => handleDelete(w._id)} className="btn-danger text-sm px-3 py-1">Delete</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Workouts;
