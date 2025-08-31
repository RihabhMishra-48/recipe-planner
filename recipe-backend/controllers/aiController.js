
const Pantry = require('../models/Pantry');
const { getAISuggestions } = require('../utils/aiHelper');

exports.getRecipeSuggestions = async (req, res) => {
  const pantry = await Pantry.findOne({ user: req.user.id });
  if (!pantry || !pantry.items?.length) {
    return res.json({ suggestions: [] });
  }
  const suggestions = await getAISuggestions(pantry.items);
  return res.json({ suggestions });
};
