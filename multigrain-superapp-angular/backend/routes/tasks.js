const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Task = require('../models/Task');

// Get tasks
router.get('/', auth, async (req, res) => {
  const tasks = await Task.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(tasks);
});

// Create
router.post('/', auth, async (req, res) => {
  const { title, notes, dueDate } = req.body;
  const task = new Task({ user: req.user.id, title, notes, dueDate });
  await task.save();
  res.json(task);
});

// Update toggle done
router.put('/:id', auth, async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, user: req.user.id });
  if(!task) return res.status(404).json({ msg: 'Not found' });
  Object.assign(task, req.body);
  await task.save();
  res.json(task);
});

// Delete
router.delete('/:id', auth, async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  res.json({ msg: 'Deleted' });
});

module.exports = router;
