const express = require("express");
const router = express.Router();
const { addPrescription, getPrescriptions } = require("../controllers/prescriptionController");

router.post("/add", addPrescription);
router.get("/all", getPrescriptions);

module.exports = router;
