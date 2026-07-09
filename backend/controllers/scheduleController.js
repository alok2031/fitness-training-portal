// controllers/scheduleController.js - Handles weekly schedule generation

const Schedule = require('../models/Schedule');
const Workout = require('../models/Workout');
const User = require('../models/User');

// Rule-based schedule generator
// Maps day -> muscle group based on user goal and level
const generatePlan = (fitnessGoal, fitnessLevel, bmi) => {
  // Determine BMI category
  let bmiCategory = 'normal';
  if (bmi) {
    if (bmi < 18.5) bmiCategory = 'underweight';
    else if (bmi >= 25 && bmi < 30) bmiCategory = 'overweight';
    else if (bmi >= 30) bmiCategory = 'obese';
  }

  // Default plan for general fitness / muscle gain
  let plan = {
    monday: 'chest',
    tuesday: 'back',
    wednesday: 'cardio',
    thursday: 'legs',
    friday: 'shoulders',
    saturday: 'arms',
    sunday: 'rest',
  };

  // Modify based on goal
  if (fitnessGoal === 'weight_loss' || bmiCategory === 'overweight' || bmiCategory === 'obese') {
    plan = {
      monday: 'cardio',
      tuesday: 'full_body',
      wednesday: 'cardio',
      thursday: 'core',
      friday: 'cardio',
      saturday: 'full_body',
      sunday: 'rest',
    };
  } else if (fitnessGoal === 'weight_gain' || bmiCategory === 'underweight') {
    plan = {
      monday: 'chest',
      tuesday: 'back',
      wednesday: 'legs',
      thursday: 'shoulders',
      friday: 'arms',
      saturday: 'full_body',
      sunday: 'rest',
    };
  }

  // Add summary text
  const summary = Object.entries(plan)
    .map(([day, focus]) => `${day.charAt(0).toUpperCase() + day.slice(1)}: ${focus === 'rest' ? 'Rest Day' : focus.replace('_', ' ').toUpperCase()}`)
    .join('\n');

  return { plan, summary };
};

// @desc    Get user's schedule
// @route   GET /api/schedule
// @access  Private
const getSchedule = async (req, res) => {
  try {
    let schedule = await Schedule.findOne({ user: req.user._id })
      .populate('schedule.monday')
      .populate('schedule.tuesday')
      .populate('schedule.wednesday')
      .populate('schedule.thursday')
      .populate('schedule.friday')
      .populate('schedule.saturday')
      .populate('schedule.sunday');

    if (!schedule) {
      return res.status(404).json({ message: 'No schedule found. Please generate one.' });
    }

    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Generate a personalized schedule
// @route   POST /api/schedule/generate
// @access  Private
const generateSchedule = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const { fitnessGoal, fitnessLevel, bmi } = user;

    // Generate rule-based plan
    const { plan, summary } = generatePlan(fitnessGoal, fitnessLevel, bmi);

    // Fetch workouts for each day's category
    const scheduleData = {};

    for (const [day, category] of Object.entries(plan)) {
      if (category === 'rest') {
        scheduleData[day] = [];
      } else {
        // Get up to 3 workouts matching the category and user level
        const workouts = await Workout.find({
          category,
          difficulty: fitnessLevel,
        }).limit(3);

        // If no exact level match, get any workouts in that category
        if (workouts.length === 0) {
          const anyWorkouts = await Workout.find({ category }).limit(3);
          scheduleData[day] = anyWorkouts.map((w) => w._id);
        } else {
          scheduleData[day] = workouts.map((w) => w._id);
        }
      }
    }

    // Delete old schedule if exists
    await Schedule.findOneAndDelete({ user: req.user._id });

    // Create new schedule
    const schedule = await Schedule.create({
      user: req.user._id,
      schedule: scheduleData,
      planSummary: summary,
    });

    res.status(201).json({ message: 'Schedule generated successfully', planSummary: summary, schedule });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSchedule, generateSchedule };
