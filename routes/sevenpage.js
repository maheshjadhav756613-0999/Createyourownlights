const express = require('express');
const router = express.Router();
const controller = require('../controllers/sevenPageController');

router.get('/', controller.listSevenPages);
router.get('/:id', controller.getSevenPage);
router.post('/', controller.createSevenPage);
router.put('/:id', controller.updateSevenPage);
router.delete('/:id', controller.deleteSevenPage);

module.exports = router;
