// backend/controllers/doctorController.js
const Doctor = require('../models/Doctor');

const addDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, slots } = req.body;
    const doc = new Doctor({ name, specialization, experience, slots });
    await doc.save();
    res.status(201).json({ message: 'Doctor added', doctor: doc });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const listDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const getDoctor = async (req, res) => {
  try {
    const doc = await Doctor.findById(req.params.id);
    if (!doc) return res.status(404).json({ message: 'Doctor not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const addReview = async (req, res) => {
  try {
    const { doctorId } = req.params;
    const { userId, rating, comment } = req.body;
    const doc = await Doctor.findById(doctorId);
    if (!doc) return res.status(404).json({ message: 'Doctor not found' });
    doc.reviews.push({ user: userId, rating, comment });
    await doc.save();
    res.json({ message: 'Review added', rating: doc.calculateRating() });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { addDoctor, listDoctors, getDoctor, addReview };
