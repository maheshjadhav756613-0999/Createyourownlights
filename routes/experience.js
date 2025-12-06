const express = require('express');
const router = express.Router();
const controller = require('../controllers/experienceController');

// GET /api/experience - list all experiences
router.get('/', controller.listExperiences);

// GET /api/experience/:id - get one
router.get('/:id', controller.getExperience);

// POST /api/experience - create
router.post('/', controller.createExperience);

// PUT /api/experience/:id - update
router.put('/:id', controller.updateExperience);

// DELETE /api/experience/:id - remove
router.delete('/:id', controller.deleteExperience);

module.exports = router;
