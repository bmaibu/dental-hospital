const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');
const socketUtils = require('../utils/socket');

// GET /api/success-stories - Public list
router.get('/', (req, res) => {
  res.json({ success: true, count: store.successStories.length, successStories: store.successStories });
});

// POST /api/success-stories - Admin add story
router.post('/', verifyToken, requireAdmin, (req, res) => {
  const { title, category, patientAge, beforeImage, afterImage, story, duration } = req.body;
  if (!title || !beforeImage || !afterImage) {
    return res.status(400).json({ success: false, message: 'Title, before image, and after image are required.' });
  }

  const newStory = {
    _id: 'ss_' + Date.now(),
    title,
    category: category || 'Restorative Dentistry',
    patientAge: Number(patientAge) || 30,
    beforeImage,
    afterImage,
    story: story || '',
    duration: duration || '2 Weeks'
  };

  store.successStories.unshift(newStory);
  socketUtils.emitEvent('success_stories_updated', { action: 'create', data: newStory });
  res.status(201).json({ success: true, message: 'Success story created', successStory: newStory });
});

// PUT /api/success-stories/:id - Admin edit story
router.put('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.successStories.findIndex(s => s._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Story not found' });
  }

  store.successStories[index] = { ...store.successStories[index], ...req.body };
  socketUtils.emitEvent('success_stories_updated', { action: 'update', data: store.successStories[index] });
  res.json({ success: true, message: 'Success story updated', successStory: store.successStories[index] });
});

// DELETE /api/success-stories/:id - Admin delete
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.successStories.findIndex(s => s._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Story not found' });
  }

  const deleted = store.successStories.splice(index, 1)[0];
  socketUtils.emitEvent('success_stories_updated', { action: 'delete', data: deleted });
  res.json({ success: true, message: 'Success story deleted', successStory: deleted });
});

module.exports = router;
