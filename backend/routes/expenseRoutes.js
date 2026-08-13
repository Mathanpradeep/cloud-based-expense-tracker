import express from 'express';
import { getExpenses, getExpenseSummary, addExpense, deleteExpense } from '../controllers/expenseController.js';

const router = express.Router();

router.get('/', getExpenses);
router.get('/summary', getExpenseSummary);
router.post('/', addExpense);
router.delete('/:id', deleteExpense);

export default router;
