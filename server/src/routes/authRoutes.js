const express = require('express');
const router = express.Router();
const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const { protect } = require('../middleware/auth');
router.post('/register', async (req,res) => {
  try {
    const { name, email, password, role } = req.body;
    if (await User.findOne({ email })) return res.status(400).json({ message: 'User already exists' });
    const user = await User.create({ name, email, password, role });
    res.status(201).json({ _id:user._id, name:user.name, email:user.email, role:user.role, token:generateToken(user._id) });
  } catch(e){ res.status(500).json({ message:e.message }); }
});
router.post('/login', async (req,res) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (user && (await user.matchPassword(req.body.password))) return res.json({ _id:user._id, name:user.name, email:user.email, role:user.role, token:generateToken(user._id) });
    res.status(401).json({ message: 'Invalid email or password' });
  } catch(e){ res.status(500).json({ message:e.message }); }
});
router.get('/me', protect, (req,res) => res.json(req.user));
module.exports = router;
