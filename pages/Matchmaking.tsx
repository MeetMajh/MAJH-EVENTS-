
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import mockApi from '../services/mockApiService';
import { Game } from '../types';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/icons/Icon';

type MatchmakingState = 'idle' | 'queuing' | 'found';

const Matchmaking: React.FC = () => {
    const [games, setGames] = useState<Game[]>([]);
    const [selectedGame, setSelectedGame] = useState<Game | null>(null);
    const [state, setState] = useState<MatchmakingState>('idle');
    const [queueTime, setQueueTime] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        mockApi.fetchGames().then(setGames);
    }, []);

    useEffect(() => {
        let timer: number;
        if (state === 'queuing') {
            timer = window.setInterval(() => {
                setQueueTime(prev => prev + 1);
            }, 1000);
            
            // Simulate match found after 5-10 seconds
            const foundTimeout = setTimeout(() => {
                setState('found');
            }, 5000 + Math.random() * 5000);

            return () => {
                clearInterval(timer);
                clearTimeout(foundTimeout);
            };
        }
    }, [state]);

    const handleSelectGame = (game: Game) => {
        setSelectedGame(game);
        setState('queuing');
        setQueueTime(0);
    };

    const handleCancel = () => {
        setState('idle');
        setSelectedGame(null);
    };
    
    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    }

    if (state === 'queuing') {
        return (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <h2 className="text-2xl font-bold text-white">Searching for match in {selectedGame?.name}...</h2>
                <div className="text-6xl font-mono text-brand-accent my-8">{formatTime(queueTime)}</div>
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-brand-accent"></div>
                <Button variant="danger" className="mt-12" onClick={handleCancel}>Cancel Search</Button>
            </div>
        );
    }
    
    if (state === 'found') {
        return (
            <div className="text-center">
                <h2 className="text-4xl font-bold text-green-400 animate-pulse">Match Found!</h2>
                <Card className="max-w-4xl mx-auto mt-8 p-8">
                    <h3 className="text-xl font-bold text-white">Game Ready: {selectedGame?.name}</h3>
                    <div className="flex justify-around items-center my-8">
                        <div className="text-center">
                            <img src="https://picsum.photos/seed/user-avatar/100/100" className="w-24 h-24 rounded-full mx-auto border-4 border-blue-500"/>
                            <p className="mt-2 font-bold text-white">You</p>
                        </div>
                        <span className="text-4xl font-bold text-neutral-500">VS</span>
                        <div className="text-center">
                            <img src="https://picsum.photos/seed/opponent/100/100" className="w-24 h-24 rounded-full mx-auto border-4 border-red-500"/>
                            <p className="mt-2 font-bold text-white">Opponent123</p>
                        </div>
                    </div>
                    <div className="flex justify-center gap-4">
                        <Button variant="primary" size="lg" onClick={() => navigate('/livestream-studio')}>Go to Livestream</Button>
                        <Button variant="secondary" size="lg" onClick={handleCancel}>Return to Lobby</Button>
                    </div>
                </Card>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-white">Player vs. Player Matchmaking</h2>
            <p className="text-neutral-400">Select a game to find a real-time match against another player.</p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {games.map(game => (
                    <Card key={game.id} className="p-0 group cursor-pointer" onClick={() => handleSelectGame(game)}>
                        <div className="relative overflow-hidden rounded-t-lg">
                            <img src={game.imageUrl} alt={game.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <h3 className="absolute bottom-3 left-3 text-lg font-bold text-white">{game.name}</h3>
                        </div>
                        <div className="p-3 bg-neutral-700 group-hover:bg-brand-primary transition-colors rounded-b-lg text-center font-semibold">
                           Find Match
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Matchmaking;
