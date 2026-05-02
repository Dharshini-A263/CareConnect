const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Register
router.post("/register", async (req, res) => {
  try {
    console.log(req.body);
    const { name, email, password, role } = req.body;

    // 🔍 Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const user = new User({ name, email, password, role });
    await user.save();

    res.json({ message: "User registered successfully" });

  } catch (err) {
    console.log(err); // 👈 VERY IMPORTANT (see real error)
    res.status(500).json({ error: "Server error" });
  }
});
// Login
router.post("/login", async (req, res) => {
    console.log("LOGIN API HIT");
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });
  
  if (!user) {
    return res.status(400).json({ error: "Invalid credentials" });
  }

  res.json({ message: "Login successful", user });
});

module.exports = router;