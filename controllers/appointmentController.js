// backend/controllers/appointmentController.js
const Appointment = require('../models/Appointment');

const bookAppointment = async (req, res) => {
  try {
    // expect: userId, doctorId, date, time
    const { userId, doctorId, date, time } = req.body;
    const appt = new Appointment({ user: userId, doctor: doctorId, date, time, status: 'PENDING' });
    await appt.save();
    res.status(201).json({ message: 'Appointment created', appointment: appt });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const listUserAppointments = async (req, res) => {
  try {
    const userId = req.params.userId;
    const appts = await Appointment.find({ user: userId }).populate('doctor').sort({ createdAt: -1 });
    res.json(appts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const listAllAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find().populate('user').populate('doctor').sort({ createdAt: -1 });
    res.json(appts);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminRemarks } = req.body;

    if (!["CONFIRMED", "REJECTED"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const appt = await Appointment.findById(id);
    if (!appt) return res.status(404).json({ message: "Appointment not found" });

    appt.status = status;
    if (adminRemarks) appt.adminRemarks = adminRemarks;

    await appt.save();

    res.json({ message: 'Status updated', appointment: appt });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

const getRecentAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find()
      .populate("user")
      .populate("doctor")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json(appts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error loading recent appointments" });
  }
};
const getPendingAppointments = async (req, res) => {
  try {
    const appts = await Appointment.find({ status: "PENDING" })
      .populate("user")
      .populate("doctor")
      .sort({ createdAt: -1 });

    res.json(appts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error loading pending appointments" });
  }
};


module.exports = { bookAppointment, listUserAppointments, listAllAppointments, updateStatus, getRecentAppointments,  getPendingAppointments};
