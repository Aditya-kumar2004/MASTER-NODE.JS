const mongoose = require('mongoose');

const suggestionSchema = new mongoose.Schema({
  userId:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, trim: true, lowercase: true },
  category: { type: String, enum: ['bug', 'feature', 'content', 'other'], default: 'feature' },
  message:  { type: String, required: true, trim: true },
  createdAt:{ type: Date, default: Date.now }
});

module.exports = mongoose.model('Suggestion', suggestionSchema);
