// controllers/progressController.js - Handles progress tracking

const Progress = require('../models/Progress');
const User = require('../models/User');

// @desc    Get all progress records for logged-in user
// @route   GET /api/progress
// @access  Private
const getProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user._id }).sort({ date: -1 }); // Latest first
    res.json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new progress entry
// @route   POST /api/progress
// @access  Private
const addProgress = async (req, res) => {
  const { weight, notes } = req.body;

  try {
    // Get user to calculate BMI
    const user = await User.findById(req.user._id);
    let bmi = null;

    if (user.height && weight) {
      const heightInMeters = user.height / 100;
      bmi = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(2));
    }

    const progress = await Progress.create({
      user: req.user._id,
      weight,
      bmi,
      notes,
    });

    // Also update the user's current weight and BMI
    user.weight = weight;
    if (bmi) user.bmi = bmi;
    await user.save();

    res.status(201).json(progress);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a progress entry
// @route   DELETE /api/progress/:id
// @access  Private
const deleteProgress = async (req, res) => {
  try {
    const progress = await Progress.findById(req.params.id);

    if (!progress) {
      return res.status(404).json({ message: 'Progress entry not found' });
    }

    // Make sure user owns this entry
    if (progress.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this entry' });
    }

    await progress.deleteOne();
    res.json({ message: 'Progress entry deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getProgress, addProgress, deleteProgress };
