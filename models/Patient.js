const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  name: String,
  phone: String,
  doctorId: String
});

module.exports = mongoose.model("Patient", patientSchema);
