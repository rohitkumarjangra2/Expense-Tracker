const mongoose = require('mongoose');

const BudgetSchema = new mongoose.Schema({
  category: {
    type: String,
    required: [true, 'Please add a category'],
    unique: true,
    trim: true
  },
  limit: {
    type: Number,
    required: [true, 'Please specify a monthly budget limit'],
    min: [0, 'Budget limit must be 0 or greater']
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Budget', BudgetSchema);
