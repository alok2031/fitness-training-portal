// models/Workout.js - Workout schema

const mongoose = require('mongoose');

const workoutSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please enter workout name'],
      trim: true,
    },
    category: {
      type: String,
      required: [true, 'Please enter workout category'],
      enum: ['chest', 'back', 'legs', 'shoulders', 'arms', 'cardio', 'core', 'full_body'],
    },
    description: {
      type: String,
      required: [true, 'Please enter workout description'],
    },
    duration: {
      type: Number, // in minutes
      required: [true, 'Please enter workout duration'],
    },
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      required: true,
    },
    caloriesBurned: {
      type: Number,
      required: [true, 'Please enter calories burned'],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Workout', workoutSchema);
