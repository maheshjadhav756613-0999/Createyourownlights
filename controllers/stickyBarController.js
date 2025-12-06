const StickyBar = require('../models/StickyBar');

async function listStickyBars(req, res) {
  try {
    const items = await StickyBar.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list sticky bars' });
  }
}

async function getStickyBar(req, res) {
  try {
    const item = await StickyBar.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get sticky bar' });
  }
}

async function createStickyBar(req, res) {
  try {
    const payload = req.body;
    const item = await StickyBar.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create sticky bar' });
  }
}

async function updateStickyBar(req, res) {
  try {
    const item = await StickyBar.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update sticky bar' });
  }
}

async function deleteStickyBar(req, res) {
  try {
    await StickyBar.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listStickyBars, getStickyBar, createStickyBar, updateStickyBar, deleteStickyBar };
