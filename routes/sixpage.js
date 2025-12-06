const express = require('express');
const router = express.Router();
const controller = require('../controllers/sixPageController');

router.get('/', controller.listSixPages);
router.get('/:id', controller.getSixPage);
router.post('/', controller.createSixPage);
router.put('/:id', controller.updateSixPage);
router.delete('/:id', controller.deleteSixPage);

module.exports = router;
