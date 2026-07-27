const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');

// GET /api/settings - Public view
router.get('/', (req, res) => {
  res.json({ success: true, settings: store.settings });
});

// PUT /api/settings - Admin update hospital details
router.put('/', verifyToken, requireAdmin, (req, res) => {
  store.settings = {
    ...store.settings,
    ...req.body
  };

  res.json({
    success: true,
    message: 'Hospital details and website settings updated successfully',
    settings: store.settings
  });
});

module.exports = router;
