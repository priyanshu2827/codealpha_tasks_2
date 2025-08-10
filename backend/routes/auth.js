const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User } = require('../models');
router.post('/register', async (req,res) => {
  try {
    const { name,email,password } = req.body;
    const hash = await bcrypt.hash(password,10);
    const u = await User.create({ name, email, password_hash: hash });
    res.json({ id: u.id, email: u.email });
  } catch (e) { res.status(400).json({ error: e.message }); }
});
router.post('/login', async (req,res) => {
  try {
    const { email,password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message:'Invalid' });
    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message:'Invalid' });
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET);
    res.json({ token });
  } catch (e) { res.status(500).json({ error: e.message }); }
});
module.exports = router;
