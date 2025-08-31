
const mongoose = require('mongoose');

const pantrySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items: [{ type: String }]
}, { timestamps: true });

module.exports = mongoose.model('Pantry', pantrySchema);
