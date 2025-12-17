const mongoose = require("mongoose");

const SKUSchema = new mongoose.Schema({
  name: String,
  voltage: Number,
  insulation: String,
  conductor: String,
  section: Number,
  armoured: Boolean,
  pricePerMeter: Number
});

module.exports = mongoose.model("SKU", SKUSchema);
