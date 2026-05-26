const express = require('express');
const router = express.Router();
const {
  getBudgets,
  setBudget,
  deleteBudget
} = require('../controllers/budgetController');

router.route('/')
  .get(getBudgets)
  .post(setBudget);

router.route('/:id')
  .delete(deleteBudget);

module.exports = router;
