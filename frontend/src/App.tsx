import React from 'react';
import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Home, Gamepad2, Gift, User } from 'lucide-react';
import { clsx } from 'clsx';
import WinGo from './WinGo';

import Login from './pages/Login';
import Register from './pages/Register';

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/activity', label: 'Activity', icon: Gift },
    { path: '/promotion', label: 'Promotion', icon: Gamepad2 },
    { path: '/wallet', label: 'Wallet', icon: User },
    { path: '/account', label: 'Account', icon: User },
  ];

  return (
    <div className="flex flex-col min-h-screen relative pb-16">
      <main className="flex-1 overflow-y-auto">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white border-t border-gray-200 flex justify-around items-center h-16 px-2 z-50 rounded-t-2xl shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={clsx(
                "flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors",
                isActive ? "text-primary" : "text-gray-400 hover:text-gray-600"
              )}
            >
              <div className={clsx(
                "p-1 rounded-full",
                isActive && "bg-primary/10"
              )}>
                <Icon size={24} className={isActive ? "fill-primary text-primary" : ""} />
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function HomePage() {
  return (
    <div className="p-4 space-y-4">
      {/* Header / Carousel placeholder */}
      <div className="bg-primary text-white rounded-xl p-6 shadow-lg shadow-primary/30 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold italic">Daman</h1>
          <p className="text-sm opacity-90">Superstar Clone</p>
        </div>
        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
           ✨
        </div>
      </div>

      {/* Games Grid */}
      <div>
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span className="w-1 h-5 bg-primary rounded-full inline-block"></span>
          Original Games
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {/* WinGo Card */}
          <Link to="/wingo" className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 active:scale-95 transition-transform">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl shadow-md flex items-center justify-center text-white text-2xl font-bold">
              W
            </div>
            <span className="font-semibold text-gray-700">Win Go</span>
            <span className="text-xs text-gray-400">1 Min / 3 Min</span>
          </Link>
          
          {/* Trx Card */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center gap-2 opacity-50">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl shadow-md flex items-center justify-center text-white text-2xl font-bold">
              T
            </div>
            <span className="font-semibold text-gray-700">Trx Win Go</span>
            <span className="text-xs text-gray-400">Coming Soon</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Main App Routes (With Bottom Nav) */}
        <Route path="/*" element={
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/activity" element={<div className="p-4">Activity Page</div>} />
              <Route path="/promotion" element={<div className="p-4">Promotion Page</div>} />
              <Route path="/wallet" element={<div className="p-4">Wallet Page</div>} />
              <Route path="/account" element={<div className="p-4">Account Page</div>} />
              <Route path="/wingo" element={<WinGo />} />
            </Routes>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
