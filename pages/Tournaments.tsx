
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { Tournament, TournamentStatus } from '../types';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/icons/Icon';

const getStatusBadgeClass = (status: TournamentStatus) => {
    switch (status) {
        case TournamentStatus.LIVE:
            return 'bg-red-500 text-white';
        case TournamentStatus.UPCOMING:
            return 'bg-yellow-500 text-black';
        case TournamentStatus.COMPLETED:
            return 'bg-neutral-600 text-neutral-300';
    }
};

const TournamentCard: React.FC<{ tournament: Tournament }> = ({ tournament }) => (
    <Card className="overflow-hidden flex flex-col">
        <img src={tournament.gameCoverUrl} alt={tournament.game} className="w-full h-40 object-cover" />
        <div className="p-4 flex-grow flex flex-col">
            <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-white">{tournament.name}</h3>
                <span className={`px-2 py-1 text-xs font-bold rounded ${getStatusBadgeClass(tournament.status)}`}>
                    {tournament.status}
                </span>
            </div>
            <p className="text-sm text-neutral-400 mt-1">{tournament.game}</p>
            
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                    <p className="text-neutral-500">Prize Pool</p>
                    <p className="font-semibold text-brand-accent">${tournament.prizePool.toLocaleString()}</p>
                </div>
                <div>
                    <p className="text-neutral-500">Participants</p>
                    <p className="font-semibold text-white">{tournament.participants} / {tournament.maxParticipants}</p>
                </div>
            </div>

            <div className="mt-auto pt-4">
                <Button variant="primary" className="w-full">
                    {tournament.status === TournamentStatus.UPCOMING ? 'Register Now' : 'View Details'}
                </Button>
            </div>
        </div>
    </Card>
);

const Tournaments: React.FC = () => {
    const [tournaments, setTournaments] = useState<Tournament[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        mockApi.fetchTournaments().then(data => {
            setTournaments(data);
            setLoading(false);
        });
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Tournaments</h2>
                <Button variant="primary" leftIcon={<Icon name="plus" className="w-4 h-4" />}>Create Tournament</Button>
            </div>
            
            {loading ? (
                <p>Loading tournaments...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {tournaments.map(t => <TournamentCard key={t.id} tournament={t} />)}
                </div>
            )}
        </div>
    );
};

export default Tournaments;
