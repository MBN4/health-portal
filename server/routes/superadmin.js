const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const isSuperAdmin = require('../middleware/isSuperAdmin');
const Patient = require('../models/Patient');

router.get('/deletion-requests', [auth, isSuperAdmin], async (req, res) => {
  try {
    const requests = await Patient.find({ deletionStatus: 'pending' });
    res.json(requests);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post('/approve-deletion/:id', [auth, isSuperAdmin], async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    await patient.deleteOne();
    res.json({ msg: 'Patient deletion approved and completed.' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.post('/deny-deletion/:id', [auth, isSuperAdmin], async (req, res) => {
  try {
    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      { deletionStatus: null },
      { new: true }
    );
    if (!patient) {
      return res.status(404).json({ msg: 'Patient not found' });
    }
    res.json(patient);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;