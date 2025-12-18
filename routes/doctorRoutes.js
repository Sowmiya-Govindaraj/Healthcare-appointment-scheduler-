// backend/routes/doctorRoutes.js
const express = require('express');
const router = express.Router();
const { addDoctor, listDoctors, getDoctor, addReview } = require('../controllers/doctorController');
const { adminAuth } = require('../middleware/adminMiddleware');
const { userAuth } = require('../middleware/authMiddleware');

// Public
router.get('/', listDoctors);
router.get('/:id', getDoctor);

// Admin: add doctor
router.post('/', adminAuth, addDoctor);

// Add review (user must be authenticated)
router.post('/:doctorId/reviews', userAuth, addReview);

module.exports = router;
