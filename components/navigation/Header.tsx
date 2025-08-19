
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../icons/Icon';
import Button from '../common/Button';
import { useAuth } from '../../contexts/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="h-20 flex items-center justify-between px-8 bg-neutral-800 border-b border-neutral-700 flex-shrink-0">
      <div className="relative w-full max-w-xs">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Icon name="search" className="w-5 h-5 text-neutral-500" />
        </div>
        <input
          type="text"
          placeholder="Search tournaments, players, items..."
          className="w-full bg-neutral-700 border border-neutral-600 rounded-lg pl-10 pr-4 py-2 text-white placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-brand-primary"
        />
      </div>
      <div className="flex items-center space-x-6">
        {user ? (
          <div className="relative">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
              <img src={user.avatarUrl} alt={user.name} className="w-10 h-10 rounded-full" />
              <div>
                <p className="font-semibold text-white">{user.name}</p>
                <p className="text-xs text-brand-accent">{user.isSubscribed ? 'Pro Subscriber' : 'Standard User'}</p>
              </div>
              <Icon name="chevron-down" className={`w-5 h-5 text-neutral-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </div>
            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-neutral-700 rounded-md shadow-lg py-1 z-50">
                <a href="#/profile" className="block px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-600">Profile</a>
                <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-neutral-600">
                  Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <Button variant="primary" onClick={() => navigate('/login')}>Login / Sign Up</Button>
        )}
      </div>
    </header>
  );
};

export default Header;
