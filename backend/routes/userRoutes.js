// routes/userRoutes.js - User routes

const express = require('express');
const router = express.Router();
const { getAllUsers, getUserById, updateProfile, deleteUser } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');

// Profile update - any logged-in user
router.put('/profile', protect, updateProfile);

// Admin-only routes
router.get('/', protect, adminOnly, getAllUsers);
router.get('/:id', protect, adminOnly, getUserById);
router.delete('/:id', protect, adminOnly, deleteUser);

module.exports = router;
