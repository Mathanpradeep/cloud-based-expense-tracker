import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Receipt, 
  PlusCircle, 
  Search, 
  Grid, 
  List as ListIcon, 
  Calendar,
  ArrowUpDown,
  Filter,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

import { expenseService } from '../services/expenseService';
import ExpenseCard from '../components/ExpenseCard';
import ExpenseTable from '../components/ExpenseTable';
import ExpenseEditModal from '../components/ExpenseEditModal';
import LoadingSpinner from '../components/LoadingSpinner';

const Expenses = () => {
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
  
  // Filter & Sort States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'amount'
  const [sortOrder, setSortOrder] = useState('desc'); // 'desc' | 'asc'

  // Edit Modal State
  const [editingExpense, setEditingExpense] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Notification / Toast
  const [notification, setNotification] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    fetchExpenses();
  }, [searchTerm, selectedCategory, startDate, endDate, sortBy, sortOrder]);

  const fetchExpenses = async () => {
    try {
      setLoading(true);
      const data = await expenseService.getExpenses({
        search: searchTerm,
        category: selectedCategory,
        startDate,
        endDate,
        sortBy,
        sortOrder
      });
      setExpenses(data);
    } catch (err) {
      setErrorMsg('Failed to load expense records.');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await expenseService.deleteExpense(id);
      setNotification('Expense record deleted successfully!');
      fetchExpenses();
      setTimeout(() => setNotification(''), 3000);
    } catch (err) {
      setErrorMsg('Failed to delete expense.');
    }
  };

  const handleOpenEdit = (expense) => {
    setEditingExpense(expense);
    setIsEditModalOpen(true);
  };

  const handleSaveEdit = async (id, updatedFields) => {
    try {
      await expenseService.updateExpense(id, updatedFields);
      setNotification('Expense record updated successfully!');
      fetchExpenses();
      setTimeout(() => setNotification(''), 3000);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update expense.');
    }
  };

  const categories = ['All', 'Subscriptions', 'Education', 'Food & Dining', 'Technology', 'Travel & Transport', 'Utilities', 'Other'];

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-6 rounded-3xl">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Expense Records</h1>
          <p className="text-xs text-slate-400 mt-1">Search, filter, edit, and audit logged transactions</p>
        </div>

        <Link
          to="/add-expense"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Log New Expense</span>
        </Link>
      </div>

      {/* Toast Notifications */}
      {notification && (
        <div className="p-3.5 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl text-emerald-400 text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{notification}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3.5 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-xs font-semibold flex items-center gap-2">
          <AlertCircle className="w-4 h-4" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Comprehensive Filter Toolbar */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-3xl space-y-4">
        {/* Row 1: Search & Category Pills */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
          {/* Search Box */}
          <div className="flex items-center gap-2 bg-slate-800/80 rounded-xl px-3.5 py-2 w-full lg:w-80 border border-slate-700/60 focus-within:border-blue-500 transition-all">
            <Search className="w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search description, tag..."
              className="bg-transparent text-xs text-white placeholder-slate-500 focus:outline-none w-full"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full lg:w-auto pb-1 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'bg-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-700/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Row 2: Date Filters & Sort Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-slate-800/80 text-xs">
          {/* Date Range Inputs */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/60">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="bg-transparent text-xs text-white focus:outline-none"
                placeholder="From"
              />
            </div>
            <span className="text-slate-500">to</span>
            <div className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-xl border border-slate-700/60">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="bg-transparent text-xs text-white focus:outline-none"
                placeholder="To"
              />
            </div>
            {(startDate || endDate) && (
              <button
                onClick={() => { setStartDate(''); setEndDate(''); }}
                className="text-[11px] text-blue-400 hover:underline"
              >
                Clear Dates
              </button>
            )}
          </div>

          {/* Sort & View Layout Buttons */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={`${sortBy}-${sortOrder}`}
                onChange={(e) => {
                  const [b, o] = e.target.value.split('-');
                  setSortBy(b);
                  setSortOrder(o);
                }}
                className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-3 py-1.5 text-xs text-white focus:outline-none"
              >
                <option value="date-desc">Date (Newest First)</option>
                <option value="date-asc">Date (Oldest First)</option>
                <option value="amount-desc">Amount (High to Low)</option>
                <option value="amount-asc">Amount (Low to High)</option>
              </select>
            </div>

            {/* Layout Toggle */}
            <div className="flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === 'table' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Table View"
              >
                <ListIcon className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-all ${
                  viewMode === 'grid' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Grid View"
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main List Display */}
      {loading ? (
        <LoadingSpinner label="Filtering expenses..." />
      ) : viewMode === 'table' ? (
        <ExpenseTable expenses={expenses} onEdit={handleOpenEdit} onDelete={handleDelete} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {expenses.map((exp) => (
            <ExpenseCard key={exp.id} expense={exp} onEdit={handleOpenEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Edit Modal Component */}
      <ExpenseEditModal
        expense={editingExpense}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleSaveEdit}
      />
    </div>
  );
};

export default Expenses;
