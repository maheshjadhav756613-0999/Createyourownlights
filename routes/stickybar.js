const express = require('express');
const router = express.Router();
const controller = require('../controllers/stickyBarController');

router.get('/', controller.listStickyBars);
router.get('/:id', controller.getStickyBar);
router.post('/', controller.createStickyBar);
router.put('/:id', controller.updateStickyBar);
router.delete('/:id', controller.deleteStickyBar);

module.exports = router;
