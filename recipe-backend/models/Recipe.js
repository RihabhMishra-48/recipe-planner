
const mongoose = require('mongoose');

const recipeSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  ingredients: [{ type: String }],
  prepTime: { type: String, default: '' },
  cookTime: { type: String, default: '' },
  servings: { type: Number, default: 1 }
}, { timestamps: true });

module.exports = mongoose.model('Recipe', recipeSchema);
