const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');
const socketUtils = require('../utils/socket');

// GET /api/gallery - Public view
router.get('/', (req, res) => {
  res.json({ success: true, count: store.gallery.length, gallery: store.gallery });
});

// POST /api/gallery - Admin upload/add photo
router.post('/', verifyToken, requireAdmin, (req, res) => {
  const { title, category, imageUrl, description } = req.body;
  if (!title || !imageUrl) {
    return res.status(400).json({ success: false, message: 'Title and image URL are required.' });
  }

  const newItem = {
    _id: 'gal_' + Date.now(),
    title,
    category: category || 'Facility',
    imageUrl,
    description: description || ''
  };

  store.gallery.unshift(newItem);
  socketUtils.emitEvent('gallery_updated', { action: 'create', data: newItem });
  res.status(201).json({ success: true, message: 'Gallery item added', item: newItem });
});

// DELETE /api/gallery/:id - Admin delete photo
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.gallery.findIndex(g => g._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Gallery item not found' });
  }

  const deleted = store.gallery.splice(index, 1)[0];
  socketUtils.emitEvent('gallery_updated', { action: 'delete', data: deleted });
  res.json({ success: true, message: 'Gallery item deleted', item: deleted });
});

module.exports = router;
