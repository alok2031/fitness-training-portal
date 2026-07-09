// pages/Profile.jsx - View and edit fitness profile

import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Profile = () => {
  const { user, updateUser } = useAuth();

  const [formData, setFormData] = useState({
    name: '', age: '', gender: 'male',
    height: '', weight: '', fitnessGoal: 'general_fitness', fitnessLevel: 'beginner',
  });
  const [bmi, setBmi] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/auth/me');
        setFormData({
          name: data.name || '',
          age: data.age || '',
          gender: data.gender || 'male',
          height: data.height || '',
          weight: data.weight || '',
          fitnessGoal: data.fitnessGoal || 'general_fitness',
          fitnessLevel: data.fitnessLevel || 'beginner',
        });
        setBmi(data.bmi);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  // Calculate BMI live
  useEffect(() => {
    if (formData.height && formData.weight) {
      const h = formData.height / 100;
      const calculated = parseFloat((formData.weight / (h * h)).toFixed(2));
      setBmi(calculated);
    }
  }, [formData.height, formData.weight]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      const { data } = await api.put('/users/profile', formData);
      setBmi(data.bmi);
      updateUser({ ...user, name: data.name, role: user.role });
      setMessage('Profile updated successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const getBmiLabel = (bmi) => {
    if (!bmi) return '';
    if (bmi < 18.5) return '(Underweight)';
    if (bmi < 25) return '(Normal)';
    if (bmi < 30) return '(Overweight)';
    return '(Obese)';
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen text-blue-600">Loading...</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">My Fitness Profile</h1>

        {/* BMI display */}
        {bmi && (
          <div className="card mb-6 bg-blue-50 border border-blue-200">
            <p className="text-blue-700 font-semibold text-lg">
              BMI: {bmi} <span className="text-sm font-normal">{getBmiLabel(bmi)}</span>
            </p>
            <p className="text-sm text-blue-500 mt-1">Based on your height and weight</p>
          </div>
        )}

        {message && (
          <div className={`px-4 py-2 rounded-lg mb-4 text-sm ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="card space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-label">Full Name</label>
              <input name="name" value={formData.name} onChange={handleChange} className="input-field" required />
            </div>
            <div>
              <label className="form-label">Age</label>
              <input name="age" type="number" value={formData.age} onChange={handleChange} className="input-field" min="10" max="100" />
            </div>
            <div>
              <label className="form-label">Gender</label>
              <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="form-label">Height (cm)</label>
              <input name="height" type="number" value={formData.height} onChange={handleChange} className="input-field" min="100" max="250" />
            </div>
            <div>
              <label className="form-label">Weight (kg)</label>
              <input name="weight" type="number" value={formData.weight} onChange={handleChange} className="input-field" min="30" max="300" />
            </div>
            <div>
              <label className="form-label">Fitness Goal</label>
              <select name="fitnessGoal" value={formData.fitnessGoal} onChange={handleChange} className="input-field">
                <option value="weight_loss">Weight Loss</option>
                <option value="weight_gain">Weight Gain</option>
                <option value="muscle_gain">Muscle Gain</option>
                <option value="general_fitness">General Fitness</option>
              </select>
            </div>
            <div>
              <label className="form-label">Fitness Level</label>
              <select name="fitnessLevel" value={formData.fitnessLevel} onChange={handleChange} className="input-field">
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </form>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
