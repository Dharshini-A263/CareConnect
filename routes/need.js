const express = require("express");
const router = express.Router();
const Need = require("../models/Need");

// ➕ Add Need
router.post("/add", async (req, res) => {
  try {
    const { orphanageName, text } = req.body;
    if (!text || !orphanageName)
      return res.status(400).json({ message: "All fields required" });

    const need = new Need({ orphanageName, text, status: "Pending" });
    await need.save();
    res.status(201).json({ message: "Need added successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// 📥 Get All Needs
router.get("/", async (req, res) => {
  try {
    const needs = await Need.find();
    res.json(needs);
  } catch (err) {
    res.status(500).json({ message: "Error fetching needs" });
  }
});

// ✅ Accept Need
router.put("/accept/:id", async (req, res) => {
  try {
    const { donorName } = req.body;
    await Need.findByIdAndUpdate(req.params.id, {
      status: "Accepted",
      donorName: donorName
    });
    res.json({ message: "Need accepted by donor" });
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
});

// ❌ Cancel Need (by orphanage)
router.put("/cancel/:id", async (req, res) => {
  try {
    await Need.findByIdAndUpdate(req.params.id, {
      status: "Cancelled"
    });
    res.json({ message: "Need cancelled" });
  } catch (err) {
    res.status(500).json({ message: "Error cancelling need" });
  }
});

// 🎉 Mark Received (by orphanage)
router.put("/received/:id", async (req, res) => {
  try {
    await Need.findByIdAndUpdate(req.params.id, {
      status: "Received"
    });
    res.json({ message: "Marked as Received" });
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
});

module.exports = router;