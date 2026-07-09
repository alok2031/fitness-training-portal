// routes/scheduleRoutes.js - Schedule routes

const express = require('express');
const router = express.Router();
const { getSchedule, generateSchedule } = require('../controllers/scheduleController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getSchedule);
router.post('/generate', protect, generateSchedule);

module.exports = router;
