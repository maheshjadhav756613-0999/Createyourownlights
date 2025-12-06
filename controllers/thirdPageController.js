const ThirdPage = require('../models/ThirdPage');

async function listThirdPages(req, res) {
  try {
    const items = await ThirdPage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list third pages' });
  }
}

async function getThirdPage(req, res) {
  try {
    const item = await ThirdPage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get third page' });
  }
}

async function createThirdPage(req, res) {
  try {
    const payload = req.body;
    const item = await ThirdPage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create third page' });
  }
}

async function updateThirdPage(req, res) {
  try {
    const item = await ThirdPage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update third page' });
  }
}

async function deleteThirdPage(req, res) {
  try {
    await ThirdPage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listThirdPages, getThirdPage, createThirdPage, updateThirdPage, deleteThirdPage };
