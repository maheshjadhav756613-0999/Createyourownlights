const FAQPage = require('../models/FAQPage');

async function listFAQPages(req, res) {
  try {
    const items = await FAQPage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list FAQ pages' });
  }
}

async function getFAQPage(req, res) {
  try {
    const item = await FAQPage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get FAQ page' });
  }
}

async function createFAQPage(req, res) {
  try {
    const payload = req.body;
    const item = await FAQPage.create(payload);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create FAQ page' });
  }
}

async function updateFAQPage(req, res) {
  try {
    const item = await FAQPage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update FAQ page' });
  }
}

async function deleteFAQPage(req, res) {
  try {
    await FAQPage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete' });
  }
}

module.exports = { listFAQPages, getFAQPage, createFAQPage, updateFAQPage, deleteFAQPage };
