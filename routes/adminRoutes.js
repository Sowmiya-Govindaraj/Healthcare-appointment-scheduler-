const express = require('express');
const router = express.Router();

const { registerAdmin, loginAdmin } = require('../controllers/adminController');
const { getAnalyticsData } = require('../controllers/analyticsController');
const { adminAuth } = require('../middleware/adminMiddleware');

// Admin auth APIs
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

// FIXED ANALYTICS ROUTE (MATCHES FRONTEND)
router.get('/analytics/data', adminAuth, getAnalyticsData);

module.exports = router;
