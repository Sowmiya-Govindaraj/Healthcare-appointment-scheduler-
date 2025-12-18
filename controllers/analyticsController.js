 // backend/controllers/analyticsController.js

const Doctor = require("../models/Doctor");
const User = require("../models/User");
const Appointment = require("../models/Appointment");

// =====================
// MAIN ANALYTICS DATA
// =====================
const getAnalyticsData = async (req, res) => {
  try {
    // TOTAL COUNTS
    const totalDoctors = await Doctor.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalAppointments = await Appointment.countDocuments();

    // =====================
    // DAILY APPOINTMENTS
    // =====================
    const dailyRaw = await Appointment.aggregate([
      {
        $group: {
          _id: {
            date: {
              $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
            }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id.date": 1 } }
    ]);

    const dailyCounts = dailyRaw.map(d => ({
      date: d._id.date,
      count: d.count
    }));

    // =====================
    // WEEKLY APPOINTMENTS
    // =====================
    const weeklyRaw = await Appointment.aggregate([
      {
        $group: {
          _id: {
            week: { $week: "$createdAt" },
            year: { $year: "$createdAt" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { "_id.year": 1, "_id.week": 1 } }
    ]);

    const weeklyCounts = weeklyRaw.map(w => ({
      week: `Week ${w._id.week} - ${w._id.year}`,
      count: w.count
    }));

    // =====================
    // SLOT AVAILABILITY
    // =====================
    const slotRaw = await Appointment.aggregate([
      {
        $group: {
          _id: "$doctor",
          bookedSlots: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: "doctors",
          localField: "_id",
          foreignField: "_id",
          as: "doctorInfo"
        }
      },
      { $unwind: "$doctorInfo" }
    ]);

    const slotAvailability = slotRaw.map(s => ({
      doctor: s.doctorInfo.name,
      slots: s.bookedSlots
    }));

    // RETURN ALL ANALYTICS TO FRONTEND
    return res.json({
      totalDoctors,
      totalUsers,
      totalAppointments,
      dailyCounts,
      weeklyCounts,
      slotAvailability
    });

  } catch (err) {
    console.error("Analytics Controller Error:", err);
    return res.status(500).json({ message: "Analytics Error" });
  }
};

module.exports = { getAnalyticsData };
