const mongoose = require("mongoose");

const prescriptionSchema = new mongoose.Schema({
  patientId: String,
  doctorId: String,
  medicine: String,
  dosage: String,
  times: [String],
  startDate: String,
  endDate: String
});

module.exports = mongoose.model("Prescription", prescriptionSchema);
