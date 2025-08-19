
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

interface Integration {
    name: 'Square' | 'Shopify' | 'QuickBooks';
    logo: string;
    description: string;
}

interface StreamIntegration {
    name: 'PC / OBS Studio' | 'Xbox' | 'PlayStation';
    logo: string;
    description: string;
}

const appIntegrations: Integration[] = [
    { name: 'Square', logo: 'https://picsum.photos/seed/square/100/100', description: 'Process in-person payments at your cafe and events seamlessly.' },
    { name: 'Shopify', logo: 'https://picsum.photos/seed/shopify/100/100', description: 'Connect your online merchandise store for unified inventory.' },
    { name: 'QuickBooks', logo: 'https://picsum.photos/seed/quickbooks/100/100', description: 'Automatically sync sales and expense data for easy accounting.' },
];

const streamIntegrations: StreamIntegration[] = [
    { name: 'PC / OBS Studio', logo: 'https://picsum.photos/seed/obs/100/100', description: 'Use OBS or other broadcast software to stream from your PC.' },
    { name: 'Xbox', logo: 'https://picsum.photos/seed/xbox/100/100', description: 'Stream directly from your Xbox console by linking your account.' },
    { name: 'PlayStation', logo: 'https://picsum.photos/seed/ps5/100/100', description: 'Connect your PlayStation stream to our platform.' },
];

const IntegrationCard: React.FC<{ integration: Integration }> = ({ integration }) => {
    const [isConnected, setIsConnected] = useState(false);
    const [isSyncing, setIsSyncing] = useState(false);

    const handleSync = () => {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 2000); // Simulate sync
    };
    
    return (
        <Card className="flex flex-col md:flex-row items-center gap-6">
            <img src={integration.logo} alt={integration.name} className="w-20 h-20 rounded-lg"/>
            <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-bold text-white">{integration.name}</h3>
                <p className="text-neutral-400 mt-1">{integration.description}</p>
            </div>
            <div className="flex flex-col space-y-2 w-full md:w-auto">
                <Button 
                    variant={isConnected ? 'danger' : 'primary'} 
                    onClick={() => setIsConnected(!isConnected)}
                >
                    {isConnected ? 'Disconnect' : 'Connect'}
                </Button>
                {isConnected && integration.name === 'QuickBooks' && (
                    <Button variant="secondary" onClick={handleSync} disabled={isSyncing}>
                        {isSyncing ? 'Syncing...' : 'Sync Now'}
                    </Button>
                )}
            </div>
        </Card>
    );
};

const StreamIntegrationCard: React.FC<{ integration: StreamIntegration }> = ({ integration }) => {
    const navigate = useNavigate();
    return (
        <Card className="flex flex-col md:flex-row items-center gap-6">
            <img src={integration.logo} alt={integration.name} className="w-20 h-20 rounded-lg"/>
            <div className="flex-1 text-center md:text-left">
                <h3 className="text-xl font-bold text-white">{integration.name}</h3>
                <p className="text-neutral-400 mt-1">{integration.description}</p>
            </div>
             <div className="w-full md:w-auto">
                <Button variant="secondary" onClick={() => navigate('/livestream-studio')}>
                    Configure Connection
                </Button>
            </div>
        </Card>
    )
};

const Integrations: React.FC = () => {
    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div>
                <h2 className="text-3xl font-bold text-white text-center">App Integrations</h2>
                <p className="text-neutral-400 text-center mt-2">Connect MAJH Events to your favorite tools to automate your workflow.</p>
                <div className="space-y-6 mt-6">
                    {appIntegrations.map(int => <IntegrationCard key={int.name} integration={int} />)}
                </div>
            </div>
            <div>
                <h2 className="text-3xl font-bold text-white text-center">Streaming Integrations</h2>
                <p className="text-neutral-400 text-center mt-2">Connect your gaming platforms to stream directly to your audience.</p>
                <div className="space-y-6 mt-6">
                    {streamIntegrations.map(int => <StreamIntegrationCard key={int.name} integration={int} />)}
                </div>
            </div>
        </div>
    );
};

export default Integrations;