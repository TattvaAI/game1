import React, { useState, useEffect } from 'react';
import { ChevronLeft, RefreshCw, Volume2, ListOrdered, FileText } from 'lucide-react';

export default function WinGo() {
  const [activeTab, setActiveTab] = useState('1min');
  const [timeRemaining, setTimeRemaining] = useState(60);

  // Mock countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => (prev > 0 ? prev - 1 : 60));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const tabs = [
    { id: '1min', label: 'Win Go 1Min' },
    { id: '3min', label: 'Win Go 3Min' },
    { id: '5min', label: 'Win Go 5Min' },
    { id: '10min', label: 'Win Go 10Min' },
  ];

  return (
    <div className="bg-[#F7F8FA] min-h-screen pb-20">
      {/* Header */}
      <header className="bg-primary text-white p-4 flex items-center justify-between sticky top-0 z-10 shadow-md">
        <button className="p-1 hover:bg-white/10 rounded-lg transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">Win Go</h1>
        <button className="p-1 hover:bg-white/10 rounded-lg transition-colors flex items-center gap-1 text-sm font-medium">
          <Volume2 size={18} /> Audio
        </button>
      </header>

      {/* Wallet Card */}
      <div className="p-4 bg-white m-3 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-gray-500 text-sm font-medium mb-1">Available balance</p>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold text-gray-800">₹0.00</span>
              <button className="p-1.5 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors text-primary">
                <RefreshCw size={14} />
              </button>
            </div>
          </div>
          <button className="bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-shadow">
            Deposit
          </button>
        </div>
        <div className="flex gap-4">
          <button className="flex-1 py-2 rounded-xl bg-gray-50 text-gray-700 font-medium text-sm flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
            <span className="w-4 h-4 bg-primary/20 text-primary rounded flex items-center justify-center text-[10px]">W</span> Withdraw
          </button>
        </div>
      </div>

      {/* Notice Bar */}
      <div className="mx-3 bg-white px-3 py-2 rounded-xl text-sm text-primary flex items-center gap-2 shadow-sm mb-4">
        <Volume2 size={16} />
        <marquee className="flex-1 font-medium">Welcome to Daman Superstar - Win Go Game!</marquee>
        <button className="flex items-center gap-1 text-gray-500 bg-gray-50 px-2 py-1 rounded-lg hover:bg-gray-100 transition-colors">
          <ListOrdered size={14} /> Details
        </button>
      </div>

      {/* Time Tabs */}
      <div className="bg-white mx-3 rounded-xl p-1 flex gap-1 shadow-sm mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 text-xs font-semibold rounded-lg transition-all ${
              activeTab === tab.id
                ? 'bg-gradient-to-b from-[#FB5755] to-[#E91228] text-white shadow-md'
                : 'text-gray-500 hover:bg-gray-50'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Game Area */}
      <div className="bg-white mx-3 rounded-2xl p-4 shadow-sm relative overflow-hidden">
        {/* Timer Section */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <button className="w-6 h-6 border border-gray-200 rounded-full flex items-center justify-center text-gray-500 text-xs">
              ?
            </button>
            <span className="font-semibold text-gray-700 text-sm">How to play</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-gray-500 text-xs font-medium mb-1">Time remaining</span>
            <div className="flex items-center gap-1">
              <div className="bg-gray-100 text-primary font-mono text-xl font-bold w-7 h-9 flex items-center justify-center rounded-md border border-gray-200">
                {formatTime(timeRemaining)[0]}
              </div>
              <div className="bg-gray-100 text-primary font-mono text-xl font-bold w-7 h-9 flex items-center justify-center rounded-md border border-gray-200">
                {formatTime(timeRemaining)[1]}
              </div>
              <span className="text-gray-400 font-bold">:</span>
              <div className="bg-gray-100 text-primary font-mono text-xl font-bold w-7 h-9 flex items-center justify-center rounded-md border border-gray-200">
                {formatTime(timeRemaining)[3]}
              </div>
              <div className="bg-gray-100 text-primary font-mono text-xl font-bold w-7 h-9 flex items-center justify-center rounded-md border border-gray-200">
                {formatTime(timeRemaining)[4]}
              </div>
            </div>
          </div>
        </div>

        {/* Color Buttons */}
        <div className="flex gap-2 mb-4">
          <button className="flex-1 py-3 bg-[#17B15E] text-white rounded-xl font-bold shadow-[0_4px_0_#118848] active:translate-y-1 active:shadow-none transition-all">
            Join Green
          </button>
          <button className="flex-1 py-3 bg-[#9B48D9] text-white rounded-xl font-bold shadow-[0_4px_0_#7536A4] active:translate-y-1 active:shadow-none transition-all">
            Join Violet
          </button>
          <button className="flex-1 py-3 bg-[#F95959] text-white rounded-xl font-bold shadow-[0_4px_0_#C74747] active:translate-y-1 active:shadow-none transition-all">
            Join Red
          </button>
        </div>

        {/* Number Grid */}
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 mb-4">
          <div className="grid grid-cols-5 gap-y-4 gap-x-2">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => {
              const colorClass = num === 0 ? 'bg-gradient-to-br from-red-500 to-purple-500' :
                               num === 5 ? 'bg-gradient-to-br from-green-500 to-purple-500' :
                               num % 2 === 0 ? 'bg-red-500' : 'bg-green-500';
              return (
                <button
                  key={num}
                  className={`w-12 h-12 mx-auto rounded-full text-white font-bold text-xl shadow-md flex items-center justify-center active:scale-90 transition-transform ${colorClass}`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </div>

        {/* Big / Small Buttons */}
        <div className="flex gap-2">
          <button className="flex-1 py-3 border-2 border-[#17B15E] text-[#17B15E] bg-[#17B15E]/10 rounded-xl font-bold active:bg-[#17B15E]/20 transition-colors">
            Big
          </button>
          <button className="flex-1 py-3 border-2 border-[#F95959] text-[#F95959] bg-[#F95959]/10 rounded-xl font-bold active:bg-[#F95959]/20 transition-colors">
            Small
          </button>
        </div>
      </div>
      
      {/* Game History Tabs */}
      <div className="mt-6 flex justify-around border-b border-gray-200 mx-3">
        <button className="pb-3 text-primary font-semibold border-b-2 border-primary">Game record</button>
        <button className="pb-3 text-gray-500 font-medium hover:text-gray-700">Chart</button>
        <button className="pb-3 text-gray-500 font-medium hover:text-gray-700">My record</button>
      </div>

    </div>
  );
}
