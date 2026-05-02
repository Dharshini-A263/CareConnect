const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
// Middleware
app.use(cors());
app.use(express.json());
const authRoutes = require("./routes/auth");
const needsRoutes = require("./routes/need");
app.use("/api/auth", authRoutes);
app.use("/api/needs", needsRoutes);
// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Test Route
app.get("/", (req, res) => {
  res.send("CareConnect API Running");
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
