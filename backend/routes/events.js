const express = require('express');
const router = express.Router();
const { Event } = require('../models');
const auth = require('../middleware/auth');
const { Op } = require('sequelize');
router.get('/', async (req,res) => {
  const { q, location } = req.query;
  const where = { is_active: true };
  if (q) where[Op.or] = [{ title: { [Op.iLike]: `%${q}%` } }, { description: { [Op.iLike]: `%${q}%` } }];
  if (location) where.location = location;
  const events = await Event.findAll({ where, order: [['start_time','ASC']] });
  res.json(events);
});
router.get('/:id', async (req,res) => {
  const ev = await Event.findByPk(req.params.id);
  if (!ev) return res.status(404).json({ message:'Not found' });
  res.json(ev);
});
// Admin routes
router.post('/', auth, async (req,res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message:'Only admin' });
  const ev = await Event.create(req.body);
  res.json(ev);
});
router.put('/:id', auth, async (req,res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message:'Only admin' });
  const ev = await Event.findByPk(req.params.id);
  if (!ev) return res.status(404).json({ message:'Not found' });
  await ev.update(req.body);
  res.json(ev);
});
router.delete('/:id', auth, async (req,res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ message:'Only admin' });
  const ev = await Event.findByPk(req.params.id);
  if (!ev) return res.status(404).json({ message:'Not found' });
  await ev.destroy();
  res.json({ ok:true });
});
module.exports = router;
