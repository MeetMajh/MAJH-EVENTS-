
import React, { useState, useEffect } from 'react';
import mockApi from '../services/mockApiService';
import { Sponsor } from '../types';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const getTierColor = (tier: Sponsor['tier']) => {
    switch(tier) {
        case 'Platinum': return 'border-brand-accent';
        case 'Gold': return 'border-yellow-400';
        case 'Silver': return 'border-neutral-400';
    }
}

const SponsorCard: React.FC<{ sponsor: Sponsor }> = ({ sponsor }) => (
    <Card className={`border-t-4 ${getTierColor(sponsor.tier)}`}>
        <div className="flex flex-col items-center text-center">
            <div className="h-24 flex items-center justify-center">
                <img src={sponsor.logoUrl} alt={`${sponsor.name} logo`} className="max-h-16 max-w-full"/>
            </div>
            <h3 className="text-xl font-bold text-white mt-4">{sponsor.name}</h3>
            <p className="text-neutral-400 mt-2 flex-grow">{sponsor.description}</p>
            <span className={`mt-4 text-sm font-bold text-white px-3 py-1 rounded-full bg-neutral-700`}>{sponsor.tier} Partner</span>
        </div>
    </Card>
);

const Sponsorships: React.FC = () => {
    const [sponsors, setSponsors] = useState<Sponsor[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(true);
        mockApi.fetchSponsors().then(data => {
            setSponsors(data);
            setLoading(false);
        });
    }, []);

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-white">Partners & Sponsors</h2>
                <p className="text-neutral-400 mt-2 max-w-2xl mx-auto">We're proud to partner with industry-leading brands that share our passion for esports and community.</p>
            </div>

            {loading ? (
                <p className="text-center">Loading sponsors...</p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sponsors.map(sponsor => <SponsorCard key={sponsor.id} sponsor={sponsor} />)}
                </div>
            )}
            
            <Card className="bg-gradient-to-r from-brand-primary to-brand-secondary">
                 <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
                    <div>
                        <h3 className="text-2xl font-bold text-white">Become a Partner</h3>
                        <p className="text-white/80 mt-1">Join us in shaping the future of esports. We offer various advertising and partnership opportunities.</p>
                    </div>
                    <Button 
                        variant="ghost" 
                        size="lg" 
                        className="bg-white/20 hover:bg-white/30 text-white flex-shrink-0"
                        onClick={() => alert('Contact form simulation!')}
                    >
                        Contact Us
                    </Button>
                </div>
            </Card>
        </div>
    );
};

export default Sponsorships;