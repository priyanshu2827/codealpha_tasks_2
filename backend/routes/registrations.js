const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { Registration, Event } = require('../models');
router.post('/:eventId/register', auth, async (req,res) => {
  const ev = await Event.findByPk(req.params.eventId);
  if (!ev) return res.status(404).json({ message:'Event not found' });
  const reg = await Registration.create({ eventId: ev.id, userId: req.user.id, notes: req.body.notes });
  res.json(reg);
});
router.get('/me', auth, async (req,res) => {
  const regs = await Registration.findAll({ where: { userId: req.user.id }, include: ['event'] });
  res.json(regs);
});
router.patch('/:id/cancel', auth, async (req,res) => {
  const reg = await Registration.findByPk(req.params.id);
  if (!reg) return res.status(404).json({ message:'Not found' });
  if (reg.userId !== req.user.id && req.user.role !== 'admin') return res.status(403).json({ message:'Forbidden' });
  await reg.update({ status: 'cancelled' });
  res.json(reg);
});
module.exports = router;
