

import React from 'react';
import { DashboardIcon, TournamentIcon, PosIcon, InventoryIcon, ProjectIcon, BrandIcon, IntegrationIcon, UserIcon, SearchIcon, PlusIcon, ChevronDownIcon, LivestreamIcon, MatchmakingIcon, LeaderboardIcon, NewsIcon, DiscordIcon, HashtagIcon, VolumeUpIcon, MicrophoneIcon, HeadphonesIcon, PhoneOffIcon, SponsorshipIcon } from './index';

export type IconName = 'dashboard' | 'tournament' | 'pos' | 'inventory' | 'project' | 'brand' | 'livestream' | 'integration' | 'profile' | 'user' | 'search' | 'plus' | 'chevron-down' | 'matchmaking' | 'leaderboard' | 'news' | 'discord' | 'hashtag' | 'volume-up' | 'microphone' | 'headphones' | 'phone-off' | 'sponsorships';

interface IconProps {
  name: IconName;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, className = 'w-6 h-6' }) => {
  const icons: { [key in IconName]: React.ReactNode } = {
    dashboard: <DashboardIcon className={className} />,
    tournament: <TournamentIcon className={className} />,
    pos: <PosIcon className={className} />,
    inventory: <InventoryIcon className={className} />,
    project: <ProjectIcon className={className} />,
    brand: <BrandIcon className={className} />,
    livestream: <LivestreamIcon className={className} />,
    integration: <IntegrationIcon className={className} />,
    profile: <UserIcon className={className} />,
    user: <UserIcon className={className} />,
    search: <SearchIcon className={className} />,
    plus: <PlusIcon className={className} />,
    'chevron-down': <ChevronDownIcon className={className} />,
    matchmaking: <MatchmakingIcon className={className} />,
    leaderboard: <LeaderboardIcon className={className} />,
    news: <NewsIcon className={className} />,
    discord: <DiscordIcon className={className} />,
    hashtag: <HashtagIcon className={className} />,
    'volume-up': <VolumeUpIcon className={className} />,
    microphone: <MicrophoneIcon className={className} />,
    headphones: <HeadphonesIcon className={className} />,
    'phone-off': <PhoneOffIcon className={className} />,
    sponsorships: <SponsorshipIcon className={className} />,
  };
  return <>{icons[name]}</>;
};

export default Icon;