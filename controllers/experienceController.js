const Experience = require('../models/Experience');

async function listExperiences(req, res) {
  try {
    const items = await Experience.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list experiences' });
  }
}

async function getExperience(req, res) {
  try {
    const item = await Experience.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get experience' });
  }
}

async function createExperience(req, res) {
  try {
    const payload = req.body;
    const item = await Experience.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create experience' });
  }
}

async function updateExperience(req, res) {
  try {
    const item = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update experience' });
  }
}

async function deleteExperience(req, res) {
  try {
    await Experience.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listExperiences, getExperience, createExperience, updateExperience, deleteExperience };
