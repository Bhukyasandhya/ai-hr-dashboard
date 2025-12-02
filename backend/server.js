const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const Employee = require("./models/Employees");
const authRoutes = require("./routes/auth");

const app = express();

/* ================= MIDDLEWARE ================= */
app.use(cors());
app.use(express.json());

/* ================= AUTH ROUTES ================= */
app.use("/api/auth", authRoutes);

/* ================= MONGODB CONNECTION ================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Error:", err.message));

/* ================= TEST ROUTE ================= */
app.get("/", (req, res) => {
  res.send("Backend is running successfully 🚀");
});

/* ================= EMPLOYEE ROUTES ================= */

// GET all employees
app.get("/api/employees", async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ADD employee
app.post("/api/employees", async (req, res) => {
  try {
    const newEmployee = new Employee({
      name: req.body.name,
      role: req.body.role,
    });

    const savedEmployee = await newEmployee.save();
    res.status(201).json(savedEmployee);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

/* ================= START SERVER ================= */
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("✅ Backend running on http://localhost:" + PORT);
});
