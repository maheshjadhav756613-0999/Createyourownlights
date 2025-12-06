const express = require('express');
const router = express.Router();
const controller = require('../controllers/thirdPageController');

router.get('/', controller.listThirdPages);
router.get('/:id', controller.getThirdPage);
router.post('/', controller.createThirdPage);
router.put('/:id', controller.updateThirdPage);
router.delete('/:id', controller.deleteThirdPage);

module.exports = router;
