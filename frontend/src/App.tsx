import { Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';
import Wallet from './pages/Wallet';
import Activity from './pages/Activity';
import Account from './pages/Account';
import Promotion from './pages/Promotion';
import WinGo from './WinGo';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/game/wingo" element={<WinGo />} />
      
      {/* Layout Routes */}
      <Route path="/" element={<AppLayout><Home /></AppLayout>} />
      <Route path="/wallet" element={<AppLayout><Wallet /></AppLayout>} />
      <Route path="/activity" element={<AppLayout><Activity /></AppLayout>} />
      <Route path="/promotion" element={<AppLayout><Promotion /></AppLayout>} />
      <Route path="/account" element={<AppLayout><Account /></AppLayout>} />
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
