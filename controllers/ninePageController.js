const NinePage = require('../models/NinePage');

async function listNinePages(req, res) {
  try {
    const items = await NinePage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list nine pages' });
  }
}

async function getNinePage(req, res) {
  try {
    const item = await NinePage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get nine page' });
  }
}

async function createNinePage(req, res) {
  try {
    const payload = req.body;
    const item = await NinePage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create nine page' });
  }
}

async function updateNinePage(req, res) {
  try {
    const item = await NinePage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update nine page' });
  }
}

async function deleteNinePage(req, res) {
  try {
    await NinePage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listNinePages, getNinePage, createNinePage, updateNinePage, deleteNinePage };
