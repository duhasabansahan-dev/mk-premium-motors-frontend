const mongoose = require("mongoose");

const carSchema = new mongoose.Schema({
  title: String,
  price: String,
  year: String,
  fuel: String,
  transmission: String,
  description: String,
  configuration: String,
  images: [String],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Car", carSchema);
