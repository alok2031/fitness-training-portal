// models/Schedule.js - Weekly schedule schema

const mongoose = require('mongoose');

const scheduleSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    // Each day holds a list of workouts
    schedule: {
      monday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
      tuesday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
      wednesday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
      thursday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
      friday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
      saturday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
      sunday: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Workout' }],
    },
    // Rule-based plan summary (text)
    planSummary: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Schedule', scheduleSchema);
