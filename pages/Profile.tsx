
import React from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useAuth } from '../contexts/AuthContext';
import { Navigate } from 'react-router-dom';

const Profile: React.FC = () => {
    const { user } = useAuth();

    if (!user) {
        return <Navigate to="/login" />;
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-white">My Profile</h2>

            <Card>
                <h3 className="text-xl font-bold text-white border-b border-neutral-700 pb-4 mb-6">Account Information</h3>
                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="md:col-span-1 flex flex-col items-center">
                            <img src={user.avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full" />
                            <Button variant="secondary" size="sm" className="mt-4">Change Avatar</Button>
                        </div>
                        <div className="md:col-span-2 space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-neutral-300">Display Name</label>
                                <input type="text" defaultValue={user.name} className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-300">Email Address</label>
                                <input type="email" defaultValue={user.email} className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md" />
                            </div>
                        </div>
                    </div>
                </form>
            </Card>

            <Card>
                <h3 className="text-xl font-bold text-white border-b border-neutral-700 pb-4 mb-6">User Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-medium text-neutral-300">Favorite Games</label>
                        <input type="text" defaultValue={user.favoriteGames?.join(', ')} placeholder="e.g., Valorant, Rocket League" className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md" />
                         <p className="text-xs text-neutral-500 mt-1">Separate games with a comma.</p>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-neutral-300">Favorite Teams</label>
                        <input type="text" defaultValue={user.favoriteTeams?.join(', ')} placeholder="e.g., Sentinels, T1" className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md" />
                    </div>
                </div>
            </Card>
            
            <Card>
                <h3 className="text-xl font-bold text-white border-b border-neutral-700 pb-4 mb-4">Subscription</h3>
                 <div className="flex justify-between items-center">
                    <div>
                        <p className="text-white">You are on the <span className="font-bold text-brand-accent">{user.isSubscribed ? 'Pro Plan' : 'Standard Plan'}</span>.</p>
                        <p className="text-neutral-400 text-sm">Your subscription renews on August 31, 2024.</p>
                    </div>
                    <Button variant="secondary">Manage Subscription</Button>
                </div>
            </Card>

            <div className="flex justify-end pt-4">
                <Button variant="primary" size="lg">Save All Changes</Button>
            </div>
        </div>
    );
};

export default Profile;
