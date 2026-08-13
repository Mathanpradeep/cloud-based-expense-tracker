const STORAGE_KEY = 'cloud_expense_tracker_items';

const initialExpenses = [
  {
    id: 'exp-101',
    amount: 14.99,
    category: 'Subscriptions',
    description: 'AWS EC2 Cloud Micro Server Instance',
    date: '2026-08-10',
    paymentMethod: 'Credit Card'
  },
  {
    id: 'exp-102',
    amount: 5.50,
    category: 'Education',
    description: 'College Lab Manual & Printouts',
    date: '2026-08-11',
    paymentMethod: 'UPI'
  },
  {
    id: 'exp-103',
    amount: 18.25,
    category: 'Food & Dining',
    description: 'Group Discussion Snacks & Coffee',
    date: '2026-08-12',
    paymentMethod: 'Cash'
  },
  {
    id: 'exp-104',
    amount: 12.00,
    category: 'Technology',
    description: 'Custom Domain .dev Renewal',
    date: '2026-08-12',
    paymentMethod: 'Debit Card'
  },
  {
    id: 'exp-105',
    amount: 45.00,
    category: 'Education',
    description: 'Cloud Computing Certification Exam Fee',
    date: '2026-07-28',
    paymentMethod: 'Net Banking'
  },
  {
    id: 'exp-106',
    amount: 29.99,
    category: 'Subscriptions',
    description: 'GitHub Copilot Student Pro',
    date: '2026-07-15',
    paymentMethod: 'Credit Card'
  }
];

const loadLocalData = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialExpenses));
    return initialExpenses;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return initialExpenses;
  }
};

const saveLocalData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

export const expenseService = {
  // Fetch list with search, filter, and sorting options
  async getExpenses(filters = {}) {
    await new Promise((res) => setTimeout(res, 150)); // simulate slight async service latency
    let items = loadLocalData();

    // 1. Search term filter
    if (filters.search && filters.search.trim() !== '') {
      const q = filters.search.toLowerCase();
      items = items.filter(
        (item) =>
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          (item.paymentMethod && item.paymentMethod.toLowerCase().includes(q))
      );
    }

    // 2. Category filter
    if (filters.category && filters.category !== 'All') {
      items = items.filter((item) => item.category === filters.category);
    }

    // 3. Date range filter
    if (filters.startDate) {
      items = items.filter((item) => item.date >= filters.startDate);
    }
    if (filters.endDate) {
      items = items.filter((item) => item.date <= filters.endDate);
    }

    // 4. Sorting
    const sortBy = filters.sortBy || 'date'; // 'date' | 'amount'
    const sortOrder = filters.sortOrder || 'desc'; // 'asc' | 'desc'

    items.sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];

      if (sortBy === 'amount') {
        valA = parseFloat(valA);
        valB = parseFloat(valB);
      }

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return items;
  },

  // Calculate high level KPI dashboard metrics
  async getDashboardSummary() {
    await new Promise((res) => setTimeout(res, 150));
    const items = loadLocalData();

    const totalExpensesAmount = items.reduce((sum, item) => sum + Number(item.amount), 0);
    const transactionCount = items.length;
    const averageExpense = transactionCount > 0 ? totalExpensesAmount / transactionCount : 0;

    // Calculate current month expenses (e.g. 2026-08)
    const currentMonthPrefix = new Date().toISOString().slice(0, 7); // "2026-08"
    const currentMonthItems = items.filter((item) => item.date.startsWith(currentMonthPrefix));
    const currentMonthAmount = currentMonthItems.reduce((sum, item) => sum + Number(item.amount), 0);

    return {
      totalExpenses: totalExpensesAmount,
      currentMonthExpenses: currentMonthAmount,
      transactionCount,
      averageExpense
    };
  },

  // Category breakdown for Pie Chart
  async getCategoryDistribution() {
    await new Promise((res) => setTimeout(res, 150));
    const items = loadLocalData();
    const map = {};

    items.forEach((item) => {
      const cat = item.category || 'Other';
      map[cat] = (map[cat] || 0) + Number(item.amount);
    });

    const categoryColors = {
      Subscriptions: '#8b5cf6', // Violet
      Education: '#10b981',     // Emerald
      'Food & Dining': '#f59e0b',// Amber
      Technology: '#3b82f6',   // Blue
      'Travel & Transport': '#ec4899', // Pink
      Utilities: '#06b6d4',    // Cyan
      Other: '#64748b'         // Slate
    };

    return Object.keys(map).map((cat) => ({
      name: cat,
      value: parseFloat(map[cat].toFixed(2)),
      color: categoryColors[cat] || '#64748b'
    }));
  },

  // Monthly trend for Line/Bar chart
  async getMonthlyTrend() {
    await new Promise((res) => setTimeout(res, 150));
    const items = loadLocalData();
    
    // Default 5-month timeline
    const monthsMap = {
      '2026-04': { month: 'Apr', amount: 120 },
      '2026-05': { month: 'May', amount: 180 },
      '2026-06': { month: 'Jun', amount: 145 },
      '2026-07': { month: 'Jul', amount: 0 },
      '2026-08': { month: 'Aug', amount: 0 }
    };

    items.forEach((item) => {
      const monthKey = item.date.slice(0, 7);
      if (monthsMap[monthKey]) {
        monthsMap[monthKey].amount += Number(item.amount);
      } else {
        const monthName = new Date(item.date).toLocaleString('default', { month: 'short' });
        monthsMap[monthKey] = { month: monthName, amount: Number(item.amount) };
      }
    });

    return Object.values(monthsMap).map((m) => ({
      ...m,
      amount: parseFloat(m.amount.toFixed(2))
    }));
  },

  // Add new expense
  async addExpense(data) {
    await new Promise((res) => setTimeout(res, 200));
    const items = loadLocalData();
    const newItem = {
      id: `exp-${Date.now()}`,
      amount: parseFloat(data.amount),
      category: data.category || 'Other',
      description: data.description || data.title || 'Expense Item',
      date: data.date || new Date().toISOString().split('T')[0],
      paymentMethod: data.paymentMethod || 'Cash'
    };

    items.unshift(newItem);
    saveLocalData(items);
    return newItem;
  },

  // Update existing expense
  async updateExpense(id, updatedFields) {
    await new Promise((res) => setTimeout(res, 200));
    let items = loadLocalData();
    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error('Expense record not found');
    }

    items[index] = {
      ...items[index],
      ...updatedFields,
      amount: parseFloat(updatedFields.amount)
    };

    saveLocalData(items);
    return items[index];
  },

  // Delete expense
  async deleteExpense(id) {
    await new Promise((res) => setTimeout(res, 150));
    let items = loadLocalData();
    items = items.filter((item) => item.id !== id);
    saveLocalData(items);
    return true;
  }
};
