const express = require('express');
const router = express.Router();
const controller = require('../controllers/eightPageController');

router.get('/', controller.listEightPages);
router.get('/:id', controller.getEightPage);
router.post('/', controller.createEightPage);
router.put('/:id', controller.updateEightPage);
router.delete('/:id', controller.deleteEightPage);

module.exports = router;
