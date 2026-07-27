const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');
const socketUtils = require('../utils/socket');

// GET /api/services - Public list
router.get('/', (req, res) => {
  res.json({ success: true, count: store.services.length, services: store.services });
});

// GET /api/services/:idOrSlug
router.get('/:idOrSlug', (req, res) => {
  const param = req.params.idOrSlug;
  const service = store.services.find(s => s._id === param || s.slug === param);
  if (!service) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }
  res.json({ success: true, service });
});

// POST /api/services - Admin add service
router.post('/', verifyToken, requireAdmin, (req, res) => {
  const { title, shortDescription, fullDescription, iconName, image, features, priceRange, durationMinutes, category } = req.body;

  if (!title || !shortDescription) {
    return res.status(400).json({ success: false, message: 'Title and short description are required.' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newService = {
    _id: 'srv_' + Date.now(),
    title,
    slug,
    iconName: iconName || 'Sparkles',
    shortDescription,
    fullDescription: fullDescription || shortDescription,
    image: image || 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop',
    features: Array.isArray(features) ? features : (features ? features.split(',').map(f => f.trim()) : ['Expert Care', 'High Hygiene Standard']),
    priceRange: priceRange || '₹1,500 - ₹5,000',
    durationMinutes: Number(durationMinutes) || 45,
    category: category || 'General'
  };

  store.services.push(newService);
  socketUtils.emitEvent('services_updated', { action: 'create', data: newService });
  res.status(201).json({ success: true, message: 'Service created successfully', service: newService });
});

// PUT /api/services/:id - Admin update service
router.put('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.services.findIndex(s => s._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  const existing = store.services[index];
  const updated = {
    ...existing,
    ...req.body,
    features: Array.isArray(req.body.features) ? req.body.features : (typeof req.body.features === 'string' ? req.body.features.split(',').map(f => f.trim()) : existing.features)
  };

  if (req.body.title && req.body.title !== existing.title) {
    updated.slug = req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }

  store.services[index] = updated;
  socketUtils.emitEvent('services_updated', { action: 'update', data: updated });
  res.json({ success: true, message: 'Service updated successfully', service: updated });
});

// DELETE /api/services/:id - Admin delete service
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.services.findIndex(s => s._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Service not found' });
  }

  const deleted = store.services.splice(index, 1)[0];
  socketUtils.emitEvent('services_updated', { action: 'delete', data: deleted });
  res.json({ success: true, message: 'Service deleted successfully', service: deleted });
});

module.exports = router;
