// backend/routes/analyticsRoutes.js
const express = require("express");
const router = express.Router();

const { getAnalyticsData } = require("../controllers/analyticsController");
const { adminAuth } = require("../middleware/adminMiddleware");

router.get("/data", adminAuth, getAnalyticsData);

module.exports = router;
