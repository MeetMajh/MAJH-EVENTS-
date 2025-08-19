
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { LeaderboardEntry } from '../types';

const Leaderboard: React.FC = () => {
    const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        mockApi.fetchLeaderboard().then(data => {
            setLeaderboard(data);
            setLoading(false);
        });
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Global Leaderboard</h2>
                {/* Placeholder for game filter */}
                <select className="bg-neutral-700 border-neutral-600 rounded-md">
                    <option>All Games</option>
                    <option>Valorant</option>
                    <option>League of Legends</option>
                </select>
            </div>

            <div className="bg-neutral-800 rounded-lg overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-neutral-700 text-xs text-neutral-400 uppercase tracking-wider">
                        <tr>
                            <th className="p-4 text-center">Rank</th>
                            <th className="p-4">Player</th>
                            <th className="p-4 text-center">Country</th>
                            <th className="p-4 text-right">Points</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-700">
                        {loading ? (
                            <tr><td colSpan={4} className="p-4 text-center">Loading leaderboard...</td></tr>
                        ) : (
                            leaderboard.map(entry => (
                                <tr key={entry.rank} className="hover:bg-neutral-700/50">
                                    <td className="p-4 text-center">
                                        <span className={`font-bold text-lg ${entry.rank <= 3 ? 'text-brand-accent' : ''}`}>{entry.rank}</span>
                                    </td>
                                    <td className="p-4 flex items-center">
                                        <img src={entry.player.avatarUrl} alt={entry.player.name} className="w-10 h-10 rounded-full mr-4" />
                                        <span className="font-medium text-white">{entry.player.name}</span>
                                    </td>
                                    <td className="p-4 text-center font-mono text-neutral-300">{entry.country}</td>
                                    <td className="p-4 text-right font-bold text-white">{entry.points.toLocaleString()}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Leaderboard;
