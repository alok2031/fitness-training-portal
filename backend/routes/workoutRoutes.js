// routes/workoutRoutes.js - Workout routes

const express = require('express');
const router = express.Router();
const {
  getAllWorkouts,
  getWorkoutById,
  createWorkout,
  updateWorkout,
  deleteWorkout,
} = require('../controllers/workoutController');
const { protect, adminOnly } = require('../middleware/auth');

// Any authenticated user can view workouts
router.get('/', protect, getAllWorkouts);
router.get('/:id', protect, getWorkoutById);

// Only admin can create, edit, delete workouts
router.post('/', protect, adminOnly, createWorkout);
router.put('/:id', protect, adminOnly, updateWorkout);
router.delete('/:id', protect, adminOnly, deleteWorkout);

module.exports = router;
