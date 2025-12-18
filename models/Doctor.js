// backend/models/Doctor.js
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  rating: Number,
  comment: String,
  createdAt: { type: Date, default: Date.now }
});

const doctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  specialization: { type: String, required: true },
  experience: Number,
  slots: [{ date: String, times: [String] }], // e.g., { date: '2025-01-12', times: ['10:00','11:00'] }
  reviews: [reviewSchema],
  createdAt: { type: Date, default: Date.now }
});

// Virtual average rating
doctorSchema.methods.calculateRating = function() {
  if (!this.reviews || this.reviews.length === 0) return 0;
  const sum = this.reviews.reduce((s, r) => s + (r.rating || 0), 0);
  return +(sum / this.reviews.length).toFixed(2);
};

module.exports = mongoose.model('Doctor', doctorSchema);
