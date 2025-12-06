const express = require('express');
const router = express.Router();
const controller = require('../controllers/faqPageController');

router.get('/', controller.listFAQPages);
router.get('/:id', controller.getFAQPage);
router.post('/', controller.createFAQPage);
router.put('/:id', controller.updateFAQPage);
router.delete('/:id', controller.deleteFAQPage);

module.exports = router;
