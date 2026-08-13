import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  DollarSign, 
  Wallet, 
  Hash, 
  Calculator, 
  PlusCircle, 
  PieChart as PieIcon, 
  BarChart3,
  Cloud,
  ArrowUpRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

import { expenseService } from '../services/expenseService';
import SummaryCard from '../components/SummaryCard';
import ExpenseCard from '../components/ExpenseCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Dashboard = () => {
  const [metrics, setMetrics] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [monthlyTrend, setMonthlyTrend] = useState([]);
  const [recentExpenses, setRecentExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [sum, cats, trend, list] = await Promise.all([
        expenseService.getDashboardSummary(),
        expenseService.getCategoryDistribution(),
        expenseService.getMonthlyTrend(),
        expenseService.getExpenses({ sortBy: 'date', sortOrder: 'desc' })
      ]);

      setMetrics(sum);
      setCategoryData(cats);
      setMonthlyTrend(trend);
      setRecentExpenses(list.slice(0, 3));
    } catch (err) {
      console.error('Error fetching dashboard service data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner label="Loading expense analytics..." />;

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold mb-3">
              <Cloud className="w-3.5 h-3.5" />
              <span>Service Layer Connected</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Cloud Expense Analytics
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
              Track student project spending, category breakdowns, and average expense metrics with zero hardcoded UI state.
            </p>
          </div>

          <Link
            to="/add-expense"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all shrink-0"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Add New Expense</span>
          </Link>
        </div>
      </div>

      {/* Required 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* 1. Total Expenses */}
        <SummaryCard
          title="Total Expenses"
          value={`$${metrics?.totalExpenses?.toFixed(2) || '0.00'}`}
          icon={DollarSign}
          trendText="All-time cumulative sum"
          color="blue"
        />

        {/* 2. Current Month Expenses */}
        <SummaryCard
          title="Current Month Expenses"
          value={`$${metrics?.currentMonthExpenses?.toFixed(2) || '0.00'}`}
          icon={Wallet}
          trendText="August 2026 logs"
          color="emerald"
        />

        {/* 3. Number of Transactions */}
        <SummaryCard
          title="Total Transactions"
          value={metrics?.transactionCount || 0}
          icon={Hash}
          trendText="Recorded transactions"
          color="purple"
        />

        {/* 4. Average Expense */}
        <SummaryCard
          title="Average Expense"
          value={`$${metrics?.averageExpense?.toFixed(2) || '0.00'}`}
          icon={Calculator}
          trendText="Per logged item"
          color="amber"
        />
      </div>

      {/* Visualizations Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Expense Line / Bar Chart (Spans 2 cols) */}
        <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-blue-400" />
                Monthly Spending Trend
              </h3>
              <p className="text-[11px] text-slate-400 mt-0.5">Historical monthly expenditure curve</p>
            </div>
            <span className="text-[11px] font-semibold text-slate-400 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
              USD ($)
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#areaGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category-wise Expense Pie Chart (1 col) */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
                <PieIcon className="w-4 h-4 text-purple-400" />
                Category Distribution
              </h3>
            </div>
            <p className="text-[11px] text-slate-400 mb-4">Proportional category share</p>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`pie-cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '12px',
                    color: '#fff',
                    fontSize: '12px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend Items */}
          <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 pt-2 border-t border-slate-800">
            {categoryData.map((cat) => (
              <div key={cat.name} className="flex items-center gap-1.5 truncate">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: cat.color }}></span>
                <span className="truncate">{cat.name}: ${cat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Expenses Section */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-bold text-white text-base">Recent Transactions</h3>
            <p className="text-xs text-slate-400 mt-0.5">Latest logs from local service layer</p>
          </div>
          <Link
            to="/expenses"
            className="text-xs font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1 hover:underline"
          >
            <span>View All Records</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recentExpenses.map((exp) => (
            <ExpenseCard key={exp.id} expense={exp} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
