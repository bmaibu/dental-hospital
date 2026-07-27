const express = require('express');
const router = express.Router();
const store = require('../data/store');
const { verifyToken, requireAdmin } = require('../middleware/auth');
const socketUtils = require('../utils/socket');

// GET /api/blogs - Public list (published only)
router.get('/', (req, res) => {
  const published = store.blogs.filter(b => b.isPublished !== false);
  res.json({ success: true, count: published.length, blogs: published });
});

// GET /api/blogs/admin - Admin view all
router.get('/admin', verifyToken, requireAdmin, (req, res) => {
  res.json({ success: true, count: store.blogs.length, blogs: store.blogs });
});

// GET /api/blogs/:slugOrId
router.get('/:slugOrId', (req, res) => {
  const blog = store.blogs.find(b => b._id === req.params.slugOrId || b.slug === req.params.slugOrId);
  if (!blog) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }
  res.json({ success: true, blog });
});

// POST /api/blogs - Admin add blog post
router.post('/', verifyToken, requireAdmin, (req, res) => {
  const { title, category, author, summary, content, image, readTime, isPublished } = req.body;
  if (!title || !content) {
    return res.status(400).json({ success: false, message: 'Title and content are required.' });
  }

  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const newBlog = {
    _id: 'blg_' + Date.now(),
    title,
    slug,
    category: category || 'Dental Tips',
    author: author || 'Dr. Srikanth M.',
    readTime: readTime || '4 min read',
    publishedAt: new Date().toISOString().split('T')[0],
    isPublished: isPublished !== undefined ? Boolean(isPublished) : true,
    image: image || 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=800&auto=format&fit=crop',
    summary: summary || title,
    content
  };

  store.blogs.unshift(newBlog);
  socketUtils.emitEvent('blogs_updated', { action: 'create', data: newBlog });
  res.status(201).json({ success: true, message: 'Article created successfully', blog: newBlog });
});

// PUT /api/blogs/:id - Admin update blog post
router.put('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.blogs.findIndex(b => b._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }

  const existing = store.blogs[index];
  const updated = { ...existing, ...req.body };

  if (req.body.title && req.body.title !== existing.title) {
    updated.slug = req.body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  }

  store.blogs[index] = updated;
  socketUtils.emitEvent('blogs_updated', { action: 'update', data: updated });
  res.json({ success: true, message: 'Article updated', blog: updated });
});

// DELETE /api/blogs/:id - Admin delete blog
router.delete('/:id', verifyToken, requireAdmin, (req, res) => {
  const index = store.blogs.findIndex(b => b._id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Article not found' });
  }

  const deleted = store.blogs.splice(index, 1)[0];
  socketUtils.emitEvent('blogs_updated', { action: 'delete', data: deleted });
  res.json({ success: true, message: 'Article deleted', blog: deleted });
});

module.exports = router;
