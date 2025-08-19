
import React from 'react';
import { Routes, Route, Outlet } from 'react-router-dom';
import Sidebar from './components/navigation/Sidebar';
import Header from './components/navigation/Header';
import Dashboard from './pages/Dashboard';
import Tournaments from './pages/Tournaments';
import PointOfSale from './pages/PointOfSale';
import Inventory from './pages/Inventory';
import ProjectManagement from './pages/ProjectManagement';
import BrandStudio from './pages/BrandStudio';
import LivestreamStudio from './pages/LivestreamStudio';
import Integrations from './pages/Integrations';
import Profile from './pages/Profile';
import LoginPage from './pages/LoginPage';
import News from './pages/News';
import Matchmaking from './pages/Matchmaking';
import Leaderboard from './pages/Leaderboard';
import CommunityServer from './pages/CommunityServer';
import Sponsorships from './pages/Sponsorships';
import { useAuth } from './contexts/AuthContext';

const AppLayout: React.FC = () => {
  const { user } = useAuth();
  if (!user) {
    // In a real app, you might use <Navigate to="/login" />
    // For this simulation, we'll allow viewing but with a prompt in the header.
  }
  return (
    <div className="flex h-screen bg-neutral-900 text-neutral-300">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-neutral-900 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

const App: React.FC = () => {
  return (
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tournaments" element={<Tournaments />} />
          <Route path="/pos" element={<PointOfSale />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/projects" element={<ProjectManagement />} />
          <Route path="/brand-studio" element={<BrandStudio />} />
          <Route path="/livestream-studio" element={<LivestreamStudio />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/news" element={<News />} />
          <Route path="/matchmaking" element={<Matchmaking />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/community" element={<CommunityServer />} />
          <Route path="/sponsorships" element={<Sponsorships />} />
        </Route>
      </Routes>
  );
};

export default App;