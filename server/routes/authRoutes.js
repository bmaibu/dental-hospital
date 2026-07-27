const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const store = require('../data/store');
const { verifyToken, requireAdmin, JWT_SECRET } = require('../middleware/auth');

// POST /api/auth/login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Please provide email and password.' });
  }

  const user = store.users.find(u => u.email.toLowerCase() === email.toLowerCase());

  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials. User not found.' });
  }

  const isMatch = bcrypt.compareSync(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid credentials. Password incorrect.' });
  }

  const token = jwt.sign(
    { id: user._id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    success: true,
    message: 'Login successful',
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
});

// GET /api/auth/me
router.get('/me', verifyToken, (req, res) => {
  const user = store.users.find(u => u._id === req.user.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      phone: user.phone
    }
  });
});

// GET /api/auth/users (Admin only)
router.get('/users', verifyToken, requireAdmin, (req, res) => {
  const sanitizedUsers = store.users.map(u => ({
    _id: u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    phone: u.phone,
    createdAt: u.createdAt
  }));
  res.json({ success: true, count: sanitizedUsers.length, users: sanitizedUsers });
});

// POST /api/auth/users (Admin create new user)
router.post('/users', verifyToken, requireAdmin, (req, res) => {
  const { name, email, password, role, phone } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
  }

  const existing = store.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ success: false, message: 'User with this email already exists.' });
  }

  const newUser = {
    _id: 'usr_' + Date.now(),
    name,
    email,
    password: bcrypt.hashSync(password, 10),
    role: role || 'admin',
    phone: phone || '',
    createdAt: new Date()
  };

  store.users.push(newUser);

  res.status(201).json({
    success: true,
    message: 'User created successfully',
    user: {
      _id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
      phone: newUser.phone
    }
  });
});

// PUT /api/auth/change-password
router.put('/change-password', verifyToken, (req, res) => {
  const { currentPassword, newPassword } = req.body;
  const user = store.users.find(u => u._id === req.user.id);

  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }

  const isMatch = bcrypt.compareSync(currentPassword, user.password);
  if (!isMatch) {
    return res.status(400).json({ success: false, message: 'Current password is incorrect' });
  }

  user.password = bcrypt.hashSync(newPassword, 10);
  res.json({ success: true, message: 'Password updated successfully' });
});

module.exports = router;
