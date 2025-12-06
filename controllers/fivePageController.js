const FivePage = require('../models/FivePage');

async function listFivePages(req, res) {
  try {
    const items = await FivePage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list five pages' });
  }
}

async function getFivePage(req, res) {
  try {
    const item = await FivePage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get five page' });
  }
}

async function createFivePage(req, res) {
  try {
    const payload = req.body;
    const item = await FivePage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create five page' });
  }
}

async function updateFivePage(req, res) {
  try {
    const item = await FivePage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update five page' });
  }
}

async function deleteFivePage(req, res) {
  try {
    await FivePage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listFivePages, getFivePage, createFivePage, updateFivePage, deleteFivePage };
