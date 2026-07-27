const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');
const socketUtils = require('../utils/socket');

// GET /api/doctors - Public list
router.get('/', (req, res) => {
  res.json({ success: true, count: store.doctors.length, doctors: store.doctors });
});

// GET /api/doctors/:id
router.get('/:id', (req, res) => {
  const doctor = store.doctors.find(d => d._id === req.params.id);
  if (!doctor) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }
  res.json({ success: true, doctor });
});

// POST /api/doctors - Admin add doctor
router.post('/', verifyToken, requireAdmin, (req, res) => {
  const { name, qualification, specialization, experienceYears, rating, reviewsCount, photo, bio, timings, consultationFee, services } = req.body;

  if (!name || !qualification || !specialization) {
    return res.status(400).json({ success: false, message: 'Name, qualification, and specialization are required.' });
  }

  const newDoctor = {
    _id: 'doc_' + Date.now(),
    name,
    qualification,
    specialization,
    experienceYears: Number(experienceYears) || 5,
    rating: Number(rating) || 4.9,
    reviewsCount: Number(reviewsCount) || 50,
    photo: photo || 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=800&auto=format&fit=crop',
    bio: bio || '',
    timings: timings || 'Mon - Sat: 9:00 AM - 6:00 PM',
    consultationFee: Number(consultationFee) || 400,
    isAvailable: true,
    services: Array.isArray(services) ? services : (services ? services.split(',').map(s => s.trim()) : ['General Dentistry'])
  };

  store.doctors.push(newDoctor);
  socketUtils.emitEvent('doctors_updated', { action: 'create', data: newDoctor });
  res.status(201).json({ success: true, message: 'Doctor profile created', doctor: newDoctor });
});

// PUT /api/doctors/:id - Admin update doctor
router.put('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.doctors.findIndex(d => d._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }

  const existing = store.doctors[index];
  const updated = {
    ...existing,
    ...req.body,
    experienceYears: req.body.experienceYears !== undefined ? Number(req.body.experienceYears) : existing.experienceYears,
    consultationFee: req.body.consultationFee !== undefined ? Number(req.body.consultationFee) : existing.consultationFee,
    services: Array.isArray(req.body.services) ? req.body.services : (typeof req.body.services === 'string' ? req.body.services.split(',').map(s => s.trim()) : existing.services)
  };

  store.doctors[index] = updated;
  socketUtils.emitEvent('doctors_updated', { action: 'update', data: updated });
  res.json({ success: true, message: 'Doctor updated successfully', doctor: updated });
});

// DELETE /api/doctors/:id - Admin delete doctor
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.doctors.findIndex(d => d._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Doctor not found' });
  }

  const deleted = store.doctors.splice(index, 1)[0];
  socketUtils.emitEvent('doctors_updated', { action: 'delete', data: deleted });
  res.json({ success: true, message: 'Doctor removed successfully', doctor: deleted });
});

module.exports = router;
