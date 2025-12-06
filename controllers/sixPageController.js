const SixPage = require('../models/SixPage');

async function listSixPages(req, res) {
  try {
    const items = await SixPage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list six pages' });
  }
}

async function getSixPage(req, res) {
  try {
    const item = await SixPage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get six page' });
  }
}

async function createSixPage(req, res) {
  try {
    const payload = req.body;
    const item = await SixPage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create six page' });
  }
}

async function updateSixPage(req, res) {
  try {
    const item = await SixPage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update six page' });
  }
}

async function deleteSixPage(req, res) {
  try {
    await SixPage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listSixPages, getSixPage, createSixPage, updateSixPage, deleteSixPage };
