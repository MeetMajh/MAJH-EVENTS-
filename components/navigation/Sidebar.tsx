

import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon, { IconName } from '../icons/Icon';

interface NavItem {
  path: string;
  name: string;
  icon: IconName;
  section?: string;
}

const navItems: NavItem[] = [
  // Core
  { path: '/', name: 'Dashboard', icon: 'dashboard', section: 'Core' },
  { path: '/tournaments', name: 'Tournaments', icon: 'tournament', section: 'Core' },
  // Gameplay
  { path: '/matchmaking', name: 'Matchmaking', icon: 'matchmaking', section: 'Gameplay' },
  { path: '/leaderboard', name: 'Leaderboard', icon: 'leaderboard', section: 'Gameplay' },
  // Content
  { path: '/news', name: 'News', icon: 'news', section: 'Content' },
  { path: '/livestream-studio', name: 'Livestream Studio', icon: 'livestream', section: 'Content' },
  { path: '/brand-studio', name: 'Brand Studio', icon: 'brand', section: 'Content' },
  // Commerce
  { path: '/pos', name: 'Point of Sale', icon: 'pos', section: 'Commerce' },
  { path: '/inventory', name: 'Inventory', icon: 'inventory', section: 'Commerce' },
  { path: '/sponsorships', name: 'Sponsorships', icon: 'sponsorships', section: 'Commerce'},
   // Management
  { path: '/projects', name: 'Projects', icon: 'project', section: 'Management' },
  { path: '/integrations', name: 'Integrations', icon: 'integration', section: 'Management' },
];

const bottomNavItems: NavItem[] = [
  { path: '/community', name: 'Join Discord', icon: 'discord'},
  { path: '/profile', name: 'Profile', icon: 'profile' },
];

const SidebarLink: React.FC<{ item: NavItem }> = ({ item }) => {
    const baseClasses = "flex items-center px-4 py-3 text-neutral-400 rounded-lg hover:bg-neutral-700 hover:text-white transition-colors duration-200";
    const activeClasses = "bg-brand-primary/20 text-brand-accent";
    return (
        <NavLink
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) => `${baseClasses} ${isActive ? activeClasses : ''}`}
        >
            <Icon name={item.icon} className="w-5 h-5 mr-3" />
            <span className="font-medium">{item.name}</span>
        </NavLink>
    );
};

const Sidebar: React.FC = () => {
  return (
    <div className="w-64 bg-neutral-800 flex flex-col border-r border-neutral-700">
      <div className="flex items-center justify-center h-20 border-b border-neutral-700">
        <h1 className="text-2xl font-black tracking-tighter text-white">
          MAJH<span className="text-brand-accent">.</span>EVENTS
        </h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => <SidebarLink key={item.name} item={item} />)}
      </nav>
      <div className="px-4 py-6 border-t border-neutral-700 space-y-2">
         {bottomNavItems.map((item) => <SidebarLink key={item.name} item={item} />)}
      </div>
    </div>
  );
};

export default Sidebar;