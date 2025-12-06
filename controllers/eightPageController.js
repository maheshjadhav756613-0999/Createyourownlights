const EightPage = require('../models/EightPage');

async function listEightPages(req, res) {
  try {
    const items = await EightPage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list eight pages' });
  }
}

async function getEightPage(req, res) {
  try {
    const item = await EightPage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get eight page' });
  }
}

async function createEightPage(req, res) {
  try {
    const payload = req.body;
    const item = await EightPage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create eight page' });
  }
}

async function updateEightPage(req, res) {
  try {
    const item = await EightPage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update eight page' });
  }
}

async function deleteEightPage(req, res) {
  try {
    await EightPage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listEightPages, getEightPage, createEightPage, updateEightPage, deleteEightPage };
