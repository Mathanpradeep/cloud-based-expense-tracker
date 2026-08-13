// Initial in-memory expense dataset for demonstration (ready for cloud DB binding)
let mockExpenses = [
  {
    id: 'exp-1',
    title: 'Cloud Server Subscription (AWS Free Tier)',
    amount: 14.99,
    category: 'Subscriptions',
    date: '2026-08-10',
    paymentMethod: 'Credit Card',
    notes: 'Monthly EC2 instance micro node fee'
  },
  {
    id: 'exp-2',
    title: 'College Library Printout',
    amount: 5.50,
    category: 'Education',
    date: '2026-08-11',
    paymentMethod: 'UPI',
    notes: 'Project report submission prints'
  },
  {
    id: 'exp-3',
    title: 'Team Coffee & Snacks',
    amount: 18.25,
    category: 'Food & Dining',
    date: '2026-08-12',
    paymentMethod: 'Cash',
    notes: 'Group study session at cafeteria'
  },
  {
    id: 'exp-4',
    title: 'Domain Registration (.dev)',
    amount: 12.00,
    category: 'Technology',
    date: '2026-08-12',
    paymentMethod: 'Debit Card',
    notes: 'Annual domain for project showcase'
  }
];

export const getExpenses = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      count: mockExpenses.length,
      data: mockExpenses
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error retrieving expenses', error: error.message });
  }
};

export const getExpenseSummary = (req, res) => {
  try {
    const totalSpent = mockExpenses.reduce((acc, curr) => acc + curr.amount, 0);
    const categoryTotals = mockExpenses.reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      summary: {
        totalExpenses: mockExpenses.length,
        totalSpent: parseFloat(totalSpent.toFixed(2)),
        budgetLimit: 500.00,
        remainingBudget: parseFloat((500.00 - totalSpent).toFixed(2)),
        categoryBreakdown: categoryTotals
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error generating summary', error: error.message });
  }
};

export const addExpense = (req, res) => {
  try {
    const { title, amount, category, date, paymentMethod, notes } = req.body;

    if (!title || !amount || !category) {
      return res.status(400).json({
        success: false,
        message: 'Please provide title, amount, and category'
      });
    }

    const newExpense = {
      id: `exp-${Date.now()}`,
      title,
      amount: parseFloat(amount),
      category,
      date: date || new Date().toISOString().split('T')[0],
      paymentMethod: paymentMethod || 'Cash',
      notes: notes || ''
    };

    mockExpenses.unshift(newExpense);

    res.status(201).json({
      success: true,
      message: 'Expense added successfully',
      data: newExpense
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error adding expense', error: error.message });
  }
};

export const deleteExpense = (req, res) => {
  try {
    const { id } = req.params;
    const initialLength = mockExpenses.length;
    mockExpenses = mockExpenses.filter((item) => item.id !== id);

    if (mockExpenses.length === initialLength) {
      return res.status(404).json({ success: false, message: 'Expense not found' });
    }

    res.status(200).json({ success: true, message: 'Expense deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error deleting expense', error: error.message });
  }
};
