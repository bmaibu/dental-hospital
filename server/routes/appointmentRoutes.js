const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');

// POST /api/appointments - Public book appointment
router.post('/', (req, res) => {
  const { patientName, patientPhone, patientEmail, serviceId, serviceName, doctorId, doctorName, date, timeSlot, notes } = req.body;

  if (!patientName || !patientPhone || !date || !timeSlot) {
    return res.status(400).json({ success: false, message: 'Name, phone number, date, and time slot are required.' });
  }

  const selectedDoctor = store.doctors.find(d => d._id === doctorId);
  const selectedService = store.services.find(s => s._id === serviceId);

  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const appointmentId = `SDH-2026-${randomNum}`;

  const newAppointment = {
    _id: 'apt_' + Date.now(),
    appointmentId,
    patientName,
    patientPhone,
    patientEmail: patientEmail || '',
    serviceId: serviceId || 'srv_1',
    serviceName: serviceName || (selectedService ? selectedService.title : 'General Consultation'),
    doctorId: doctorId || 'doc_1',
    doctorName: doctorName || (selectedDoctor ? selectedDoctor.name : 'Dr. Srikanth M.'),
    date,
    timeSlot,
    status: 'Pending',
    notes: notes || '',
    createdAt: new Date()
  };

  store.appointments.unshift(newAppointment);

  res.status(201).json({
    success: true,
    message: 'Appointment request submitted successfully!',
    appointment: newAppointment
  });
});

// GET /api/appointments - Admin view appointments
router.get('/', verifyToken, requireAdmin, (req, res) => {
  const { status, doctorId, date, search } = req.query;

  let filtered = [...store.appointments];

  if (status && status !== 'All') {
    filtered = filtered.filter(a => a.status.toLowerCase() === status.toLowerCase());
  }

  if (doctorId && doctorId !== 'All') {
    filtered = filtered.filter(a => a.doctorId === doctorId);
  }

  if (date) {
    filtered = filtered.filter(a => a.date === date);
  }

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(a =>
      a.patientName.toLowerCase().includes(q) ||
      a.patientPhone.includes(q) ||
      a.appointmentId.toLowerCase().includes(q)
    );
  }

  res.json({
    success: true,
    count: filtered.length,
    appointments: filtered
  });
});

// GET /api/appointments/stats - Admin dashboard analytics
router.get('/stats', verifyToken, requireAdmin, (req, res) => {
  const total = store.appointments.length;
  const confirmed = store.appointments.filter(a => a.status === 'Confirmed').length;
  const pending = store.appointments.filter(a => a.status === 'Pending').length;
  const completed = store.appointments.filter(a => a.status === 'Completed').length;
  const cancelled = store.appointments.filter(a => a.status === 'Cancelled').length;

  res.json({
    success: true,
    stats: {
      total,
      confirmed,
      pending,
      completed,
      cancelled,
      totalDoctors: store.doctors.length,
      totalServices: store.services.length,
      totalPatients: total + 1250, // Added base estimate
      websiteVisitors: 8430
    }
  });
});

// PUT /api/appointments/:id - Admin update appointment (Status / Reschedule)
router.put('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.appointments.findIndex(a => a._id === req.params.id || a.appointmentId === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Appointment not found' });
  }

  const existing = store.appointments[index];
  const updated = {
    ...existing,
    ...req.body
  };

  store.appointments[index] = updated;
  res.json({ success: true, message: 'Appointment updated successfully', appointment: updated });
});

// DELETE /api/appointments/:id - Admin cancel/delete
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.appointments.findIndex(a => a._id === req.params.id || a.appointmentId === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Appointment not found' });
  }

  const deleted = store.appointments.splice(index, 1)[0];
  res.json({ success: true, message: 'Appointment removed', appointment: deleted });
});

module.exports = router;
