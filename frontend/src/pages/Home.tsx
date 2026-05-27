import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Gamepad2, Trophy, Flame, ChevronRight, Bell } from 'lucide-react';
import AppLayout from '../components/layout/AppLayout';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-background pb-20">
      {/* Header Area */}
      <header className="bg-gradient-to-r from-primary to-primary-dark px-4 py-4 rounded-b-3xl shadow-lg relative overflow-hidden">
        {/* Decorative Circles */}
        <div className="absolute top-[-20%] left-[-10%] w-32 h-32 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-40 h-40 bg-white opacity-10 rounded-full"></div>
        
        <div className="flex justify-between items-center relative z-10">
          <div>
            <h1 className="text-white text-2xl font-bold tracking-wide">Daman</h1>
            <p className="text-white/80 text-sm">Welcome back!</p>
          </div>
          <div className="flex space-x-3">
            <button className="text-white" onClick={() => navigate('/login')}>Login</button>
            <button className="bg-white text-primary px-3 py-1 rounded-full text-sm font-semibold shadow-md" onClick={() => navigate('/register')}>Register</button>
          </div>
        </div>
      </header>

      {/* Announcement Bar */}
      <div className="mx-4 mt-[-15px] bg-surface rounded-xl p-3 shadow-md flex items-center z-20 relative border border-border">
        <Bell className="text-accent-gold mr-3 animate-bounce" size={20} />
        <div className="flex-1 overflow-hidden whitespace-nowrap">
          <p className="text-sm font-medium text-foreground animate-[marquee_10s_linear_infinite] inline-block">
            Welcome to the new platform! Enjoy daily rewards and seamless gaming.
          </p>
        </div>
        <button className="bg-primary/10 text-primary text-xs px-2 py-1 rounded-full font-bold ml-2">Detail</button>
      </div>

      {/* Main Games Grid */}
      <div className="px-4 mt-6">
        <div className="flex items-center mb-3">
          <Flame className="text-primary mr-2" size={24} />
          <h2 className="text-lg font-bold text-foreground">Popular Games</h2>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div 
            onClick={() => navigate('/game/wingo')}
            className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-4 shadow-lg cursor-pointer transform transition hover:scale-105 active:scale-95"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-white font-bold text-lg">Win Go</h3>
              <Gamepad2 className="text-white/80" size={24} />
            </div>
            <p className="text-white/70 text-xs mt-1">Guess colors & numbers</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="bg-white/20 text-white text-[10px] px-2 py-1 rounded-full">Hot</span>
              <ChevronRight className="text-white" size={16} />
            </div>
          </div>
          
          {/* Placeholder Game */}
          <div className="bg-gradient-to-br from-teal-400 to-emerald-500 rounded-2xl p-4 shadow-lg opacity-80 cursor-not-allowed">
            <div className="flex justify-between items-start">
              <h3 className="text-white font-bold text-lg">Slots</h3>
              <Gamepad2 className="text-white/80" size={24} />
            </div>
            <p className="text-white/70 text-xs mt-1">Coming soon</p>
            <div className="mt-4 flex justify-between items-center">
              <span className="bg-white/20 text-white text-[10px] px-2 py-1 rounded-full">New</span>
            </div>
          </div>
        </div>
      </div>

      {/* Winning Information */}
      <div className="px-4 mt-6 mb-8">
        <div className="flex items-center mb-3">
          <Trophy className="text-accent-gold mr-2" size={24} />
          <h2 className="text-lg font-bold text-foreground">Winning Information</h2>
        </div>
        
        <div className="bg-surface rounded-2xl p-4 shadow-md border border-border">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-gray-200 to-gray-300 mr-3 flex items-center justify-center font-bold text-gray-500">
                  U{i}
                </div>
                <div>
                  <p className="text-sm font-semibold">User ***{Math.floor(Math.random() * 900) + 100}</p>
                  <p className="text-xs text-muted">Win Go</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-emerald-500">+₹{(Math.random() * 5000).toFixed(2)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
};

export default Home;
