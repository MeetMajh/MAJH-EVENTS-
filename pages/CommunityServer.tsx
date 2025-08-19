

import React from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/icons/Icon';

const CommunityServer: React.FC = () => {

    const handleJoinDiscord = () => {
        // In a real application, this would be your server's invite link
        const discordInviteLink = 'https://discord.gg/your-server-invite';
        alert(`In a real app, this would open: ${discordInviteLink}`);
        // window.open(discordInviteLink, '_blank');
    };

    return (
        <div className="flex justify-center items-center h-full">
            <Card className="max-w-2xl w-full text-center p-8 lg:p-12">
                <Icon name="discord" className="w-20 h-20 text-brand-accent mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-white">Join the Community</h2>
                <p className="text-neutral-400 mt-4 max-w-md mx-auto">
                    All of our tournaments, announcements, and player chats happen on our official Discord server. Join now to connect with other players, find teams, and stay up to date.
                </p>
                <Button 
                    variant="primary" 
                    size="lg" 
                    className="mt-8"
                    leftIcon={<Icon name="discord" className="w-6 h-6" />}
                    onClick={handleJoinDiscord}
                >
                    Launch Discord
                </Button>

                {/* Simulated Widget */}
                <div className="mt-10 text-left bg-neutral-900/50 p-6 rounded-lg">
                    <div className="flex items-center justify-between">
                         <div className="flex items-center">
                            <img src="https://picsum.photos/seed/server-icon/50/50" alt="Server Icon" className="w-12 h-12 rounded-lg" />
                            <div className="ml-4">
                                <h3 className="font-bold text-white">MAJH Events HQ</h3>
                                <p className="text-sm text-green-400 flex items-center">
                                    <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
                                    1,234 Online
                                </p>
                            </div>
                        </div>
                        <span className="text-sm text-neutral-500">25,678 Members</span>
                    </div>
                    <div className="mt-4 border-t border-neutral-700 pt-4">
                        <h4 className="text-xs font-bold uppercase text-neutral-500 mb-2">Key Channels</h4>
                        <ul className="space-y-1 text-neutral-300">
                           <li className="flex items-center"><Icon name="hashtag" className="w-4 h-4 mr-2 text-neutral-500" /> announcements</li>
                           <li className="flex items-center"><Icon name="hashtag" className="w-4 h-4 mr-2 text-neutral-500" /> general-chat</li>
                           <li className="flex items-center"><Icon name="hashtag" className="w-4 h-4 mr-2 text-neutral-500" /> looking-for-group</li>
                        </ul>
                    </div>
                </div>
            </Card>
        </div>
    );
};

export default CommunityServer;