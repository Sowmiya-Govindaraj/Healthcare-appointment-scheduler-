require("dotenv").config();
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const Admin = require("./models/Admin");

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");

    const hash = await bcrypt.hash("Admin123", 10);

    const admin = new Admin({
      name: "Administrator",
      email: "admin@smartcare.com",
      password: hash
    });

    await Admin.deleteMany({ email: "admin@smartcare.com" }); // Clear old admin
    await admin.save();

    console.log("Admin created successfully!");
    console.log("Email: admin@smartcare.com");
    console.log("Password: Admin123");
    process.exit();
  })
  .catch(err => console.error(err));
