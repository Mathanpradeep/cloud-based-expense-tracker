import React from 'react';

const SummaryCard = ({ title, value, icon: Icon, trend, trendText, color = 'blue' }) => {
  const getColorClasses = () => {
    switch (color) {
      case 'emerald':
        return 'from-emerald-500/20 to-teal-500/5 text-emerald-400 border-emerald-500/30';
      case 'purple':
        return 'from-purple-500/20 to-indigo-500/5 text-purple-400 border-purple-500/30';
      case 'amber':
        return 'from-amber-500/20 to-orange-500/5 text-amber-400 border-amber-500/30';
      case 'rose':
        return 'from-rose-500/20 to-pink-500/5 text-rose-400 border-rose-500/30';
      default:
        return 'from-blue-500/20 to-cyan-500/5 text-blue-400 border-blue-500/30';
    }
  };

  return (
    <div className={`bg-gradient-to-br ${getColorClasses()} bg-slate-900 border rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-400 tracking-wide uppercase">{title}</span>
        {Icon && (
          <div className="p-2 rounded-xl bg-slate-800/80 border border-slate-700/60">
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-extrabold text-white tracking-tight">{value}</h2>
      </div>

      {trendText && (
        <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-slate-400">
          {trend && (
            <span className={`font-semibold ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
              {trend === 'up' ? '↑' : '↓'}
            </span>
          )}
          <span>{trendText}</span>
        </div>
      )}
    </div>
  );
};

export default SummaryCard;
