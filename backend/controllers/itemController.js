import Item from "../models/Item.js";

// Get items by section
export const getItemsBySection = async (req, res) => {
  try {
    const items = await Item.find({ section: req.params.sectionName });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add new item (optional)
export const addItem = async (req, res) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
