const Prescription = require("../models/Prescription");

exports.addPrescription = async (req, res) => {
  const prescription = await Prescription.create(req.body);
  res.json(prescription);
};

exports.getPrescriptions = async (req, res) => {
  const data = await Prescription.find();
  res.json(data);
};
