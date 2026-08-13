import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';

import Dashboard from './pages/Dashboard';
import AddExpense from './pages/AddExpense';
import Expenses from './pages/Expenses';
import Profile from './pages/Profile';
import Login from './pages/Login';
import Register from './pages/Register';

import { authService } from './services/authService';

function App() {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-slate-950 text-slate-100 antialiased overflow-x-hidden">
        {/* Persistent Sidebar with Mobile Slideover */}
        <Sidebar mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

        {/* Main Workspace Container */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Top Header Navbar */}
          <Navbar user={user} setMobileOpen={setMobileOpen} />

          {/* Page Body Container */}
          <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
            <Routes>
              {/* Main Dashboard */}
              <Route path="/" element={<Dashboard />} />
              <Route path="/dashboard" element={<Navigate to="/" replace />} />

              {/* Expense Management */}
              <Route path="/add-expense" element={<AddExpense />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/profile" element={<Profile />} />

              {/* Authentication */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
