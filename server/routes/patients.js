const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Patient = require('../models/Patient');

router.post('/:id/request-deletion', auth, async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }

    patient.deletionStatus = 'pending';
    await patient.save();

    res.json(patient);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.put('/:id', auth, async (req, res) => {
  try {
    // Find the patient by their ID
    let patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }

    // Update the patient's fields with the new data from the request body
    // The { new: true } option ensures the updated document is returned
    patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true }
    );

    // Send the updated patient data back
    res.json(patient);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const patients = await Patient.find().sort({ registrationDate: -1 }); // Get all, sorted by newest first
    res.json(patients);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    // Find the patient by their ID, which is passed in the URL
    const patient = await Patient.findById(req.params.id);

    // If the patient doesn't exist, send a 404 Not Found error
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }

    // If the patient exists, remove them from the database
    await patient.deleteOne();

    // Send a success message back
    res.json({ msg: 'Patient removed' });
  } catch (err) {
    console.error(err.message);
    // If the ID is not a valid format, it might cause a server error
    res.status(500).send('Server Error');
  }
});

module.exports = router;