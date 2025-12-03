const Patient = require("../models/Patient");

exports.addPatient = async (req, res) => {
  const patient = await Patient.create(req.body);
  res.json(patient);
};

exports.getPatients = async (req, res) => {
  const patients = await Patient.find();
  res.json(patients);
};
