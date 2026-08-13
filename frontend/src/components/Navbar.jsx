import React from 'react';
import { Bell, Cloud, Search, Menu, ShieldCheck } from 'lucide-react';

const Navbar = ({ user, setMobileOpen }) => {
  const cloudRegion = import.meta.env.VITE_CLOUD_REGION || 'us-east-1';

  return (
    <header className="h-16 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Menu Toggle */}
        <button
          onClick={() => setMobileOpen && setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-slate-400 hover:text-white rounded-xl bg-slate-800/80 border border-slate-700/60 transition-all"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Search Input */}
        <div className="hidden sm:flex items-center gap-3 bg-slate-800/80 rounded-xl px-3.5 py-2 w-64 md:w-80 border border-slate-700/50 focus-within:border-blue-500/50 transition-all">
          <Search className="w-4 h-4 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search expenses, tags..." 
            className="bg-transparent text-xs text-slate-200 placeholder-slate-400 focus:outline-none w-full"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3 sm:gap-4">
        {/* Cloud Status Badge */}
        <div className="hidden md:flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-3 py-1.5 rounded-full text-xs font-medium">
          <Cloud className="w-3.5 h-3.5 animate-pulse text-blue-400" />
          <span>Cloud Active ({cloudRegion})</span>
        </div>

        {/* API Connection Indicator */}
        <div className="hidden xl:flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-full text-xs font-medium">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Service Connected</span>
        </div>

        {/* Notifications */}
        <button 
          aria-label="Notifications"
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all relative"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-blue-500 rounded-full ring-2 ring-slate-900"></span>
        </button>

        {/* User Pill */}
        <div className="flex items-center gap-3 pl-2 border-l border-slate-800">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 text-sm">
            {user?.name ? user.name.charAt(0) : 'A'}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-slate-200">{user?.name || 'Alex Rivera'}</p>
            <p className="text-[10px] text-slate-400">Student Account</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
