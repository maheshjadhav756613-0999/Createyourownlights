const Footer = require('../models/Footer');

async function listFooters(req, res) {
  try {
    const items = await Footer.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list footers' });
  }
}

async function getFooter(req, res) {
  try {
    const item = await Footer.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get footer' });
  }
}

async function createFooter(req, res) {
  try {
    const payload = req.body;
    const item = await Footer.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create footer' });
  }
}

async function updateFooter(req, res) {
  try {
    const item = await Footer.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update footer' });
  }
}

async function deleteFooter(req, res) {
  try {
    await Footer.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listFooters, getFooter, createFooter, updateFooter, deleteFooter };
