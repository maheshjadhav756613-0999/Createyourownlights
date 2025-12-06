const express = require('express');
const router = express.Router();
const controller = require('../controllers/fivePageController');

// GET /api/fivepage - list all five pages
router.get('/', controller.listFivePages);

// GET /api/fivepage/:id - get one
router.get('/:id', controller.getFivePage);

// POST /api/fivepage - create
router.post('/', controller.createFivePage);

// PUT /api/fivepage/:id - update
router.put('/:id', controller.updateFivePage);

// DELETE /api/fivepage/:id - remove
router.delete('/:id', controller.deleteFivePage);

module.exports = router;
