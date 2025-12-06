const express = require('express');
const router = express.Router();
const controller = require('../controllers/ninePageController');

router.get('/', controller.listNinePages);
router.get('/:id', controller.getNinePage);
router.post('/', controller.createNinePage);
router.put('/:id', controller.updateNinePage);
router.delete('/:id', controller.deleteNinePage);

module.exports = router;
