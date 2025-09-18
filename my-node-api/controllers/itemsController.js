// my-node-api/controllers/itemsController.js
const Item = require('../models/Item');

// CREATE
exports.createItem = async (req, res) => {
  const item = new Item(req.body);
  await item.save();
  res.status(201).json(item);
};

// READ ALL
exports.getItems = async (req, res) => {
  const items = await Item.find();
  res.json(items);
};

// READ ONE
exports.getItem = async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found' });
  res.json(item);
};

// UPDATE
exports.updateItem = async (req, res) => {
  const updated = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!updated) return res.status(404).json({ message: 'Item not found' });
  res.json(updated);
};

// DELETE
exports.deleteItem = async (req, res) => {
  const deleted = await Item.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Item not found' });
  res.json({ message: 'Item deleted' });
};
