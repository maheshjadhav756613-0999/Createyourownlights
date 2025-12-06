const SecondPage = require('../models/SecondPage');

async function listPages(req, res) {
  try {
    const items = await SecondPage.find({}).lean().exec();
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to list second pages' });
  }
}

async function getPage(req, res) {
  try {
    const item = await SecondPage.findById(req.params.id).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to get second page' });
  }
}

async function createPage(req, res) {
  try {
    const item = await SecondPage.create(req.body);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create second page' });
  }
}

async function updatePage(req, res) {
  try {
    const item = await SecondPage.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean().exec();
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update second page' });
  }
}

async function deletePage(req, res) {
  try {
    await SecondPage.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete second page' });
  }
}

module.exports = { listPages, getPage, createPage, updatePage, deletePage };
