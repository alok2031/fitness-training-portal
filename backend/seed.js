const mongoose = require("mongoose");
require("dotenv").config();

const Workout = require("./models/Workout");

const workouts = [
  {
    name: "Push Ups",
    category: "chest",
    description: "Classic chest exercise",
    duration: 15,
    difficulty: "beginner",
    caloriesBurned: 80,
  },
  {
    name: "Bench Press",
    category: "chest",
    description: "Barbell chest workout",
    duration: 30,
    difficulty: "intermediate",
    caloriesBurned: 180,
  },
  {
    name: "Pull Ups",
    category: "back",
    description: "Back strengthening exercise",
    duration: 20,
    difficulty: "intermediate",
    caloriesBurned: 120,
  },
  {
    name: "Deadlift",
    category: "back",
    description: "Full back compound movement",
    duration: 40,
    difficulty: "advanced",
    caloriesBurned: 300,
  },
  {
    name: "Squats",
    category: "legs",
    description: "Leg strengthening exercise",
    duration: 25,
    difficulty: "beginner",
    caloriesBurned: 150,
  },
  {
    name: "Leg Press",
    category: "legs",
    description: "Machine leg exercise",
    duration: 30,
    difficulty: "intermediate",
    caloriesBurned: 200,
  },
  {
    name: "Shoulder Press",
    category: "shoulders",
    description: "Dumbbell shoulder workout",
    duration: 20,
    difficulty: "intermediate",
    caloriesBurned: 130,
  },
  {
    name: "Bicep Curls",
    category: "arms",
    description: "Dumbbell curls",
    duration: 15,
    difficulty: "beginner",
    caloriesBurned: 70,
  },
  {
    name: "Running",
    category: "cardio",
    description: "30 minute jogging session",
    duration: 30,
    difficulty: "beginner",
    caloriesBurned: 250,
  },
  {
    name: "Plank",
    category: "core",
    description: "Core stability exercise",
    duration: 10,
    difficulty: "beginner",
    caloriesBurned: 50,
  },
  {
    name: "Burpees",
    category: "full_body",
    description: "High intensity full body exercise",
    duration: 20,
    difficulty: "advanced",
    caloriesBurned: 220,
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Workout.deleteMany();

    await Workout.insertMany(workouts);

    console.log("✅ Workouts inserted successfully!");

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedDatabase();