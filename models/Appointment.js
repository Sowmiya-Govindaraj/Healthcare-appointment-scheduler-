// backend/models/Appointment.js
const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['PENDING','CONFIRMED','REJECTED','COMPLETED'], 
    default: 'PENDING' 
  },
  adminRemarks: { type: String }
}, { timestamps: true });   // 🔥 FIXED

module.exports = mongoose.model('Appointment', appointmentSchema);
