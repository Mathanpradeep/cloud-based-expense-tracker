import React from 'react';
import { Trash2, Edit3, CreditCard, Tag, Calendar, AlertCircle } from 'lucide-react';

const ExpenseTable = ({ expenses, onEdit, onDelete }) => {
  if (!expenses || expenses.length === 0) {
    return (
      <div className="p-12 text-center bg-slate-900/50 border border-slate-800 rounded-3xl flex flex-col items-center justify-center space-y-3">
        <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700/60 text-slate-400">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-200">No expense records found</h3>
          <p className="text-xs text-slate-400 mt-1">Try adjusting your search filter or log a new transaction.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900/60 shadow-sm">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-slate-800/80 border-b border-slate-700/70 text-slate-400 font-semibold uppercase tracking-wider">
            <th className="py-4 px-5">Description</th>
            <th className="py-4 px-5">Category</th>
            <th className="py-4 px-5">Date</th>
            <th className="py-4 px-5">Payment Method</th>
            <th className="py-4 px-5 text-right">Amount</th>
            <th className="py-4 px-5 text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800/60">
          {expenses.map((expense) => (
            <tr key={expense.id} className="hover:bg-slate-800/40 transition-colors group">
              <td className="py-4 px-5 font-medium text-slate-200">
                <div className="font-semibold text-slate-100">{expense.description || expense.title}</div>
              </td>
              <td className="py-4 px-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 font-medium text-[11px]">
                  <Tag className="w-3 h-3 text-blue-400" />
                  {expense.category}
                </span>
              </td>
              <td className="py-4 px-5 text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  {expense.date}
                </div>
              </td>
              <td className="py-4 px-5 text-slate-400">
                <div className="flex items-center gap-1.5">
                  <CreditCard className="w-3.5 h-3.5 text-slate-500" />
                  {expense.paymentMethod}
                </div>
              </td>
              <td className="py-4 px-5 text-right font-bold text-white text-sm">
                ${parseFloat(expense.amount).toFixed(2)}
              </td>
              <td className="py-4 px-5 text-center">
                <div className="flex items-center justify-center gap-1">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(expense)}
                      className="p-1.5 text-slate-400 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                      title="Edit Expense"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  )}
                  {onDelete && (
                    <button
                      onClick={() => onDelete(expense.id)}
                      className="p-1.5 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      title="Delete Expense"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;
