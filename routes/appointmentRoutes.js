// backend/routes/appointmentRoutes.js
// backend/routes/appointmentRoutes.js
const express = require('express');
const router = express.Router();

const { 
  bookAppointment, 
  listUserAppointments, 
  listAllAppointments, 
  updateStatus,
  getRecentAppointments,
  getPendingAppointments
} = require('../controllers/appointmentController');

const { userAuth } = require('../middleware/authMiddleware');
const { adminAuth } = require('../middleware/adminMiddleware');

// ---------------------
// USER ROUTES
// ---------------------

// Book (user)
router.post('/book', userAuth, bookAppointment);

// List user's appointments
router.get('/user/:userId', userAuth, listUserAppointments);

// ---------------------
// ADMIN ROUTES
// ---------------------

// Admin: list all appointments
router.get('/all', adminAuth, listAllAppointments);

// Admin: get only pending appointments
router.get('/pending', adminAuth, getPendingAppointments);

// Recent appointments (for admin dashboard)
router.get('/recent', adminAuth, getRecentAppointments);

// Admin: update status (Accept / Reject)
router.patch('/:id/status', adminAuth, updateStatus);

module.exports = router;
