const SevenPage = require('../models/SevenPage');

async function listSevenPages(req, res) {
  try {
    const items = await SevenPage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list seven pages' });
  }
}

async function getSevenPage(req, res) {
  try {
    const item = await SevenPage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get seven page' });
  }
}

async function createSevenPage(req, res) {
  try {
    const payload = req.body;
    const item = await SevenPage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create seven page' });
  }
}

async function updateSevenPage(req, res) {
  try {
    const item = await SevenPage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update seven page' });
  }
}

async function deleteSevenPage(req, res) {
  try {
    await SevenPage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listSevenPages, getSevenPage, createSevenPage, updateSevenPage, deleteSevenPage };
