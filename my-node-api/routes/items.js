// my-node-api/routes/items.js
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/itemsController');

router.post('/', ctrl.createItem);
router.get('/', ctrl.getItems);
router.get('/:id', ctrl.getItem);
router.put('/:id', ctrl.updateItem);
router.delete('/:id', ctrl.deleteItem);

module.exports = router;
