import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Volume2, HelpCircle, Clock, History, Loader2 } from 'lucide-react';
import { useAuth } from './store/useAuth';

const WinGo = () => {
  const navigate = useNavigate();
  const token = useAuth(state => state.token);
  
  const [timeLeft, setTimeLeft] = useState(120);
  const [roundId, setRoundId] = useState('2026052710123');
  const [activeTab, setActiveTab] = useState('1Min');
  const [betting, setBetting] = useState(false);
  const [toast, setToast] = useState('');

  // Mock countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setRoundId(id => (parseInt(id) + 1).toString());
          return 120;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const placeBet = async (type: string, value: string) => {
    if (!token) {
      setToast('Please login to place a bet');
      setTimeout(() => navigate('/login'), 1500);
      return;
    }

    setBetting(true);
    try {
      const response = await fetch('http://localhost:3001/api/v1/bet/place', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          round_id: roundId,
          selection_type: type,
          selection_value: value,
          amount: 10
        })
      });

      if (!response.ok) throw new Error('Bet failed');
      setToast(`Successfully bet ₹10 on ${value}!`);
    } catch (err: any) {
      setToast('Failed to place bet. Please try again.');
    } finally {
      setBetting(false);
      setTimeout(() => setToast(''), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col max-w-[480px] mx-auto relative shadow-xl overflow-hidden pb-10">
      {/* Header */}
      <header className="bg-primary px-4 py-3 flex items-center shadow-sm sticky top-0 z-10 text-white">
        <button onClick={() => navigate(-1)}>
          <ChevronLeft size={24} />
        </button>
        <h1 className="flex-1 text-center font-bold text-lg mr-2">Win Go</h1>
        <div className="flex space-x-2">
          <Volume2 size={20} />
          <HelpCircle size={20} />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto">
        {/* Wallet Banner */}
        <div className="bg-white rounded-b-3xl p-6 shadow-md mb-4 text-center">
          <p className="text-muted text-sm font-medium">Available balance</p>
          <h2 className="text-3xl font-bold text-foreground mt-1 mb-3">₹ 0.00</h2>
          <div className="flex space-x-4 justify-center">
            <button className="bg-gradient-to-r from-emerald-400 to-emerald-600 text-white px-8 py-2 rounded-full font-bold shadow-lg">Deposit</button>
            <button className="bg-white border-2 border-primary text-primary px-8 py-2 rounded-full font-bold shadow-md">Withdraw</button>
          </div>
        </div>

        {/* Game Tabs */}
        <div className="bg-surface mx-4 rounded-xl p-1 mb-4 flex shadow-sm">
          {['1Min', '3Min', '5Min', '10Min'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${
                activeTab === tab ? 'bg-gradient-to-r from-primary to-primary-dark text-white shadow-md' : 'text-muted bg-transparent hover:bg-gray-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Timer Box */}
        <div className="bg-surface mx-4 rounded-2xl p-4 shadow-md mb-4 flex justify-between items-center border border-border">
          <div>
            <div className="flex items-center text-muted mb-1">
              <History size={16} className="mr-1" />
              <span className="text-xs font-semibold">Period</span>
            </div>
            <p className="text-lg font-bold font-mono">{roundId}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center justify-end text-muted mb-1">
              <span className="text-xs font-semibold mr-1">Time remaining</span>
              <Clock size={16} />
            </div>
            <div className="flex space-x-1">
              {formatTime(timeLeft).split('').map((char, i) => (
                <div key={i} className={`w-8 h-10 ${char === ':' ? 'bg-transparent text-primary' : 'bg-gray-100 text-primary border border-gray-200'} rounded-lg flex items-center justify-center text-2xl font-bold font-mono`}>
                  {char}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Betting Area */}
        <div className="bg-surface mx-4 rounded-2xl p-4 shadow-md mb-4 relative border border-border">
          
          {/* Colors */}
          <div className="flex justify-between space-x-3 mb-6">
            <button 
              onClick={() => placeBet('color', 'green')}
              disabled={betting || timeLeft <= 5}
              className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl font-bold shadow-[0_4px_0_#059669] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50"
            >
              Green
            </button>
            <button 
              onClick={() => placeBet('color', 'violet')}
              disabled={betting || timeLeft <= 5}
              className="flex-1 bg-violet-500 hover:bg-violet-600 text-white py-3 rounded-xl font-bold shadow-[0_4px_0_#7c3aed] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50"
            >
              Violet
            </button>
            <button 
              onClick={() => placeBet('color', 'red')}
              disabled={betting || timeLeft <= 5}
              className="flex-1 bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl font-bold shadow-[0_4px_0_#dc2626] active:translate-y-1 active:shadow-none transition-all disabled:opacity-50"
            >
              Red
            </button>
          </div>

          {/* Numbers Grid */}
          <div className="grid grid-cols-5 gap-3">
            {[0,1,2,3,4,5,6,7,8,9].map(num => (
              <button
                key={num}
                onClick={() => placeBet('number', num.toString())}
                disabled={betting || timeLeft <= 5}
                className={`
                  aspect-square rounded-full flex items-center justify-center text-xl font-bold text-white shadow-md transition-transform active:scale-95 disabled:opacity-50
                  ${num === 0 ? 'bg-gradient-to-br from-red-500 to-violet-500' : ''}
                  ${num === 5 ? 'bg-gradient-to-br from-emerald-500 to-violet-500' : ''}
                  ${num % 2 === 0 && num !== 0 ? 'bg-red-500' : ''}
                  ${num % 2 !== 0 && num !== 5 ? 'bg-emerald-500' : ''}
                `}
              >
                {num}
              </button>
            ))}
          </div>

          {timeLeft <= 5 && (
            <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center backdrop-blur-sm z-10">
              <span className="text-4xl font-bold text-white font-mono animate-ping">{timeLeft}</span>
            </div>
          )}
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg text-sm z-50 animate-fade-in-up whitespace-nowrap">
          {toast}
        </div>
      )}
    </div>
  );
};

export default WinGo;
