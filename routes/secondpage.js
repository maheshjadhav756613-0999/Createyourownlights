const express = require('express');
const router = express.Router();
const controller = require('../controllers/secondPageController');

router.get('/', controller.listPages);
router.get('/:id', controller.getPage);
router.post('/', controller.createPage);
router.put('/:id', controller.updatePage);
router.delete('/:id', controller.deletePage);

module.exports = router;
