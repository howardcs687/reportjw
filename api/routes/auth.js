const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

// Register (no duplicate email check as requested)
router.post('/register', async (req,res)=>{
  try{
    const { name, email, password } = req.body;
    if(!name || !email || !password) return res.status(400).json({ message: 'Missing fields' });
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash: hash, roles: ['Publisher'] });
    res.json({ id: user._id, email: user.email });
  }catch(err){ console.error(err); res.status(500).json({ message: err.message }); }
});

// Login
router.post('/login', async (req,res)=>{
  try{
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if(!user) return res.status(401).json({ message: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id, roles: user.roles }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, email: user.email, roles: user.roles } });
  }catch(err){ console.error(err); res.status(500).json({ message: 'Server error' }); }
});

// Verify
router.post('/verify', async (req,res)=>{
  const { token } = req.body;
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(payload.id).select('-passwordHash');
    if(!user) return res.status(401).json({ message: 'Invalid token' });
    res.json({ ok:true, user });
  }catch(err){ res.status(401).json({ message: 'Invalid token' }); }
});

module.exports = router;
