import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';

import UserDashboard from './pages/user/UserDashboard';
import Cards from './pages/user/Cards';
import TokenDetail from './pages/user/TokenDetail';
import Swap from './pages/user/Swap';
import Send from './pages/user/Send';
import Receive from './pages/user/Receive';
import Settings from './pages/user/Settings';
import BusinessProfile from './pages/user/BusinessProfile';
import MobileWallet from './pages/user/MobileWallet';
import BuySell from './pages/user/BuySell';
import AdminDashboard from './pages/admin/AdminDashboard';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/dashboard/cards" element={<Cards />} />
        <Route path="/dashboard/token/:symbol" element={<TokenDetail />} />
        <Route path="/dashboard/swap" element={<Swap />} />
        <Route path="/dashboard/send" element={<Send />} />
        <Route path="/dashboard/receive" element={<Receive />} />
        <Route path="/dashboard/settings" element={<Settings />} />
        <Route path="/dashboard/business" element={<BusinessProfile />} />
        <Route path="/dashboard/buy-sell" element={<BuySell />} />
        <Route path="/mobile" element={<MobileWallet />} />
        <Route path="/admin/*" element={<AdminDashboard />} />
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
