const mongoose = require("mongoose");

const needSchema = new mongoose.Schema({
  orphanageName: String,
  text: String,
  status: {
    type: String,
    default: "Pending"
  },
  donorName: {
    type: String,
    default: ""
  }
});

module.exports = mongoose.model("Need", needSchema);