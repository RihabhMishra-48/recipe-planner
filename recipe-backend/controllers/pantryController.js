
const Pantry = require('../models/Pantry');

exports.setPantry = async (req, res) => {
  const list = Array.isArray(req.body.items) ? req.body.items : [];
  const pantry = await Pantry.findOneAndUpdate(
    { user: req.user.id },
    { items: list },
    { new: true, upsert: true }
  );
  return res.json(pantry);
};

exports.getPantry = async (req, res) => {
  const pantry = await Pantry.findOne({ user: req.user.id });
  return res.json(pantry || { items: [] });
};
