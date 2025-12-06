const express = require('express');
const router = express.Router();
const controller = require('../controllers/footerController');

router.get('/', controller.listFooters);
router.get('/:id', controller.getFooter);
router.post('/', controller.createFooter);
router.put('/:id', controller.updateFooter);
router.delete('/:id', controller.deleteFooter);

module.exports = router;
