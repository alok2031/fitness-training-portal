// pages/Admin.jsx - Admin panel (admin only)

import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Admin = () => {
  const [users, setUsers] = useState([]);
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    try {
      const [usersRes, workoutsRes] = await Promise.all([
        api.get('/users'),
        api.get('/workouts'),
      ]);
      setUsers(usersRes.data);
      setWorkouts(workoutsRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const handleDeleteUser = async (id) => {
    if (!window.confirm('Delete this user? This cannot be undone.')) return;
    try {
      await api.delete(`/users/${id}`);
      setMessage('User deleted successfully.');
      fetchData();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete user.');
    }
  };

  const handleDeleteWorkout = async (id) => {
    if (!window.confirm('Delete this workout?')) return;
    try {
      await api.delete(`/workouts/${id}`);
      setMessage('Workout deleted.');
      fetchData();
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete workout.');
    }
  };

  if (loading) return <div className="flex items-center justify-center min-h-screen text-blue-600">Loading...</div>;

  const adminUsers = users.filter(u => u.role === 'admin').length;
  const normalUsers = users.filter(u => u.role === 'user').length;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Admin Panel</h1>

        {message && <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg mb-4 text-sm">{message}</div>}

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          {['dashboard', 'users', 'workouts'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 capitalize font-medium text-sm border-b-2 transition ${
                activeTab === tab ? 'border-blue-600 text-blue-700' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Dashboard tab */}
        {activeTab === 'dashboard' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="card text-center border-l-4 border-blue-500">
              <p className="text-3xl font-bold text-blue-700">{users.length}</p>
              <p className="text-gray-500 mt-1">Total Users</p>
            </div>
            <div className="card text-center border-l-4 border-green-500">
              <p className="text-3xl font-bold text-green-700">{workouts.length}</p>
              <p className="text-gray-500 mt-1">Total Workouts</p>
            </div>
            <div className="card text-center border-l-4 border-purple-500">
              <p className="text-3xl font-bold text-purple-700">{adminUsers}</p>
              <p className="text-gray-500 mt-1">Admin Accounts</p>
            </div>
          </div>
        )}

        {/* Users tab */}
        {activeTab === 'users' && (
          <div className="card overflow-x-auto">
            <h2 className="text-lg font-semibold text-blue-700 mb-4">All Users ({users.length})</h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-2 pr-4 text-gray-600">Name</th>
                  <th className="py-2 pr-4 text-gray-600">Email</th>
                  <th className="py-2 pr-4 text-gray-600">Role</th>
                  <th className="py-2 pr-4 text-gray-600">Goal</th>
                  <th className="py-2 pr-4 text-gray-600">BMI</th>
                  <th className="py-2 text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-2 pr-4 font-medium">{u.name}</td>
                    <td className="py-2 pr-4 text-gray-500">{u.email}</td>
                    <td className="py-2 pr-4">
                      <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-600'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="py-2 pr-4 capitalize text-gray-500">{u.fitnessGoal?.replace('_', ' ') || '—'}</td>
                    <td className="py-2 pr-4">{u.bmi || '—'}</td>
                    <td className="py-2">
                      {u.role !== 'admin' && (
                        <button onClick={() => handleDeleteUser(u._id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Workouts tab */}
        {activeTab === 'workouts' && (
          <div className="card overflow-x-auto">
            <h2 className="text-lg font-semibold text-blue-700 mb-4">All Workouts ({workouts.length})</h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="py-2 pr-4 text-gray-600">Name</th>
                  <th className="py-2 pr-4 text-gray-600">Category</th>
                  <th className="py-2 pr-4 text-gray-600">Difficulty</th>
                  <th className="py-2 pr-4 text-gray-600">Duration</th>
                  <th className="py-2 pr-4 text-gray-600">Calories</th>
                  <th className="py-2 text-gray-600">Action</th>
                </tr>
              </thead>
              <tbody>
                {workouts.map((w) => (
                  <tr key={w._id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-2 pr-4 font-medium">{w.name}</td>
                    <td className="py-2 pr-4 capitalize text-gray-500">{w.category.replace('_', ' ')}</td>
                    <td className="py-2 pr-4 capitalize">{w.difficulty}</td>
                    <td className="py-2 pr-4">{w.duration} min</td>
                    <td className="py-2 pr-4">{w.caloriesBurned} kcal</td>
                    <td className="py-2">
                      <button onClick={() => handleDeleteWorkout(w._id)} className="text-red-500 hover:text-red-700 text-xs">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default Admin;
