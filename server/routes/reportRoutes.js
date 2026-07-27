const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');

// GET /api/reports/summary - Analytics dashboard reports
router.get('/summary', verifyToken, requireAdmin, (req, res) => {
  const appointmentsByStatus = {
    Confirmed: store.appointments.filter(a => a.status === 'Confirmed').length,
    Pending: store.appointments.filter(a => a.status === 'Pending').length,
    Completed: store.appointments.filter(a => a.status === 'Completed').length,
    Cancelled: store.appointments.filter(a => a.status === 'Cancelled').length
  };

  const doctorLoads = store.doctors.map(doc => {
    const docAppts = store.appointments.filter(a => a.doctorId === doc._id);
    return {
      doctorId: doc._id,
      doctorName: doc.name,
      specialization: doc.specialization,
      appointmentCount: docAppts.length
    };
  });

  const topServices = store.services.map(srv => {
    const srvAppts = store.appointments.filter(a => a.serviceId === srv._id);
    return {
      serviceId: srv._id,
      title: srv.title,
      category: srv.category,
      bookingsCount: srvAppts.length
    };
  });

  res.json({
    success: true,
    report: {
      generatedAt: new Date(),
      totalAppointments: store.appointments.length,
      appointmentsByStatus,
      doctorLoads,
      topServices,
      monthlyTrends: [
        { month: 'Jan', appointments: 120, revenue: 145000 },
        { month: 'Feb', appointments: 135, revenue: 160000 },
        { month: 'Mar', appointments: 160, revenue: 190000 },
        { month: 'Apr', appointments: 145, revenue: 175000 },
        { month: 'May', appointments: 180, revenue: 220000 },
        { month: 'Jun', appointments: 210, revenue: 260000 },
        { month: 'Jul', appointments: 240, revenue: 295000 }
      ]
    }
  });
});

module.exports = router;
