import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Receipt, 
  User, 
  LogIn, 
  UserPlus, 
  Cloud,
  Layers,
  X
} from 'lucide-react';

const Sidebar = ({ mobileOpen, setMobileOpen }) => {
  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Add Expense', path: '/add-expense', icon: PlusCircle },
    { label: 'Expenses List', path: '/expenses', icon: Receipt },
    { label: 'Profile', path: '/profile', icon: User },
  ];

  const authItems = [
    { label: 'Login', path: '/login', icon: LogIn },
    { label: 'Register', path: '/register', icon: UserPlus },
  ];

  const closeMobile = () => {
    if (setMobileOpen) setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
        ></div>
      )}

      {/* Sidebar Drawer Container */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 w-64 h-full min-h-screen bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 transition-transform duration-300 ease-in-out ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          {/* Brand Header */}
          <div className="h-16 px-6 flex items-center justify-between border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/30">
                <Cloud className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-bold text-sm text-white tracking-wide leading-tight">Cloud Tracker</h1>
                <p className="text-[10px] text-blue-400 font-medium">College Cloud Project</p>
              </div>
            </div>

            {/* Mobile Close Button */}
            <button
              onClick={closeMobile}
              className="lg:hidden text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-900"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Main Navigation */}
          <div className="p-4 space-y-6">
            <div>
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Main Menu</p>
              <nav className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>

            <div>
              <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2">Account Views</p>
              <nav className="space-y-1">
                {authItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={closeMobile}
                      className={({ isActive }) =>
                        `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        {/* Cloud Architecture Info Footnote */}
        <div className="p-4 m-4 bg-slate-900/90 border border-slate-800 rounded-xl">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-1">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>Vite + Node.js</span>
          </div>
          <p className="text-[11px] text-slate-500 leading-normal">
            Decoupled frontend & Express backend ready for cloud deployment.
          </p>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
