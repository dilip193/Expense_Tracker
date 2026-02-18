const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const auth = require('../middleware/auth');

// All routes are protected
router.use(auth);

// Expense CRUD routes
router.post('/', expenseController.addExpense);
router.get('/', expenseController.getExpenses);
router.get('/statistics', expenseController.getStatistics);
router.get('/:id', expenseController.getExpense);
router.put('/:id', expenseController.updateExpense);
router.delete('/:id', expenseController.deleteExpense);

module.exports = router;