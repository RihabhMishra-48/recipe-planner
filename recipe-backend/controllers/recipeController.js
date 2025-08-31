
const Recipe = require('../models/Recipe');

exports.createRecipe = async (req, res) => {
  try {
    const recipe = await Recipe.create({ ...req.body, user: req.user.id });
    return res.status(201).json(recipe);
  } catch (e) {
    return res.status(400).json({ error: 'Invalid recipe data' });
  }
};

exports.getMyRecipes = async (req, res) => {
  const recipes = await Recipe.find({ user: req.user.id }).sort({ createdAt: -1 });
  return res.json(recipes);
};

exports.updateRecipe = async (req, res) => {
  const updated = await Recipe.findOneAndUpdate(
    { _id: req.params.id, user: req.user.id },
    req.body,
    { new: true }
  );
  if (!updated) return res.status(404).json({ error: 'Recipe not found' });
  return res.json(updated);
};

exports.deleteRecipe = async (req, res) => {
  const deleted = await Recipe.findOneAndDelete({ _id: req.params.id, user: req.user.id });
  if (!deleted) return res.status(404).json({ error: 'Recipe not found' });
  return res.json({ message: 'Recipe deleted' });
};
