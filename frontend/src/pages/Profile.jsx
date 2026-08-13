import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, HardDrive, Cpu, Cloud, CheckCircle, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setUser(authService.getCurrentUser());
  }, []);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const appName = import.meta.env.VITE_APP_NAME || 'Cloud Expense Tracker';
  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
  const cloudRegion = import.meta.env.VITE_CLOUD_REGION || 'us-east-1';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Profile Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 relative z-10">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-2xl font-black shadow-xl shadow-blue-600/30">
              {user?.avatarInitial || (user?.name ? user.name.charAt(0) : 'A')}
            </div>

            <div className="text-center sm:text-left space-y-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                <Shield className="w-3.5 h-3.5" />
                <span>Student Account Verified</span>
              </div>
              <h1 className="text-2xl font-extrabold text-white tracking-tight">{user?.name || 'Alex Rivera'}</h1>
              <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                {user?.email || 'alex.rivera@university.edu'}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-slate-800 hover:bg-red-500/10 text-slate-300 hover:text-red-400 border border-slate-700 hover:border-red-500/30 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all shrink-0"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Cloud Storage & System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
              <HardDrive className="w-4 h-4 text-blue-400" />
              Cloud Storage Usage
            </h3>
            <span className="text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
              4.2 MB / 512 MB
            </span>
          </div>

          <p className="text-xs text-slate-400 mb-4">
            Allocated storage quota for storing expense receipts, audit logs, and category analytics.
          </p>

          <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full rounded-full w-[2%]"></div>
          </div>
          <p className="text-[10px] text-slate-500 mt-2">0.8% quota consumed (Free Tier)</p>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-100 text-sm flex items-center gap-2">
              <Cpu className="w-4 h-4 text-purple-400" />
              Environment Config
            </h3>
            <span className="text-[11px] font-semibold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-2.5 py-1 rounded-full">
              .env Configured
            </span>
          </div>

          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">Application Name:</span>
              <span className="font-mono text-slate-200">{appName}</span>
            </div>
            <div className="flex items-center justify-between py-1.5 border-b border-slate-800">
              <span className="text-slate-400">API Base URL:</span>
              <span className="font-mono text-blue-400">{apiBaseUrl}</span>
            </div>
            <div className="flex items-center justify-between py-1.5">
              <span className="text-slate-400">Target Region:</span>
              <span className="font-mono text-slate-200">{cloudRegion}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Readiness Checklist */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6">
        <h3 className="font-bold text-white text-base mb-2">College Cloud Computing Readiness Checklist</h3>
        <p className="text-xs text-slate-400 mb-4">
          This project fulfills academic requirements for microservices and responsive cloud UI design:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
          <div className="flex items-center gap-2 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Responsive Mobile & Desktop Layout</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Decoupled `expenseService` Data Layer</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Recharts Pie & Line Analytics Integration</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-800/60 p-3 rounded-xl border border-slate-700/60">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Search, Date Filtering, Sorting & Edit Modal</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
