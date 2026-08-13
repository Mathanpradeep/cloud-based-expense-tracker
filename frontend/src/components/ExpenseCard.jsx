import React from 'react';
import { Tag, Calendar, CreditCard, Edit3, Trash2 } from 'lucide-react';

const ExpenseCard = ({ expense, onEdit, onDelete }) => {
  const getCategoryColor = (category) => {
    switch (category?.toLowerCase()) {
      case 'subscriptions':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      case 'education':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'food & dining':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'technology':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700/60 hover:border-slate-600 rounded-3xl p-5 transition-all shadow-sm hover:shadow-md flex flex-col justify-between group">
      <div>
        <div className="flex items-start justify-between gap-3 mb-3">
          <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${getCategoryColor(expense.category)}`}>
            {expense.category}
          </span>
          <p className="text-lg font-extrabold text-white flex items-center">
            <span className="text-slate-400 text-sm font-normal mr-0.5">$</span>
            {parseFloat(expense.amount).toFixed(2)}
          </p>
        </div>

        <h3 className="font-semibold text-slate-100 text-sm line-clamp-2 mb-4 group-hover:text-blue-400 transition-colors">
          {expense.description || expense.title}
        </h3>
      </div>

      <div className="pt-3 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-slate-500" />
          <span>{expense.date}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 mr-1">
            <CreditCard className="w-3.5 h-3.5 text-slate-500" />
            <span>{expense.paymentMethod}</span>
          </div>

          {onEdit && (
            <button
              onClick={() => onEdit(expense)}
              className="text-slate-400 hover:text-blue-400 p-1 rounded hover:bg-blue-500/10 transition-colors"
              title="Edit expense"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          )}

          {onDelete && (
            <button
              onClick={() => onDelete(expense.id)}
              className="text-slate-400 hover:text-red-400 p-1 rounded hover:bg-red-500/10 transition-colors"
              title="Delete expense"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExpenseCard;
