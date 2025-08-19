
import React, { useState, useCallback } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { generateBrandSlogans, generateLogoImage } from '../services/geminiService';

const BrandStudio: React.FC = () => {
    const [teamName, setTeamName] = useState('');
    const [style, setStyle] = useState('Aggressive');
    const [slogans, setSlogans] = useState<string[]>([]);
    const [logoPrompt, setLogoPrompt] = useState('');
    const [logoUrl, setLogoUrl] = useState<string>('https://picsum.photos/seed/default-logo/512/512');
    const [isSloganLoading, setIsSloganLoading] = useState(false);
    const [isLogoLoading, setIsLogoLoading] = useState(false);

    const handleGenerateSlogans = useCallback(async () => {
        if (!teamName) return;
        setIsSloganLoading(true);
        const results = await generateBrandSlogans(teamName, style);
        setSlogans(results);
        setIsSloganLoading(false);
    }, [teamName, style]);

    const handleGenerateLogo = useCallback(async () => {
        if (!logoPrompt) return;
        setIsLogoLoading(true);
        const imageUrl = await generateLogoImage(logoPrompt);
        setLogoUrl(imageUrl);
        setIsLogoLoading(false);
    }, [logoPrompt]);

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Brand Studio <span className="text-sm text-brand-accent">(Pro Feature)</span></h2>
            <p className="text-neutral-400 max-w-2xl">Use our AI-powered tools to create a unique identity for your team. Generate slogans, logo ideas, and more.</p>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Slogan Generator */}
                <Card>
                    <h3 className="text-xl font-bold text-white mb-4">Slogan Generator</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-300">Team Name</label>
                            <input type="text" value={teamName} onChange={e => setTeamName(e.target.value)} placeholder="e.g., Crimson Ravens" className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-neutral-300">Style</label>
                            <select value={style} onChange={e => setStyle(e.target.value)} className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md">
                                <option>Aggressive</option>
                                <option>Minimalist</option>
                                <option>Futuristic</option>
                                <option>Playful</option>
                            </select>
                        </div>
                        <Button onClick={handleGenerateSlogans} disabled={isSloganLoading || !teamName}>
                            {isSloganLoading ? 'Generating...' : 'Generate Slogans'}
                        </Button>
                    </div>
                    {slogans.length > 0 && (
                        <div className="mt-6">
                            <h4 className="font-semibold text-white">Generated Slogans:</h4>
                            <ul className="list-disc list-inside mt-2 space-y-1 text-neutral-300">
                                {slogans.map((slogan, index) => <li key={index}>{slogan}</li>)}
                            </ul>
                        </div>
                    )}
                </Card>

                {/* Logo Generator */}
                <Card>
                    <h3 className="text-xl font-bold text-white mb-4">Logo Idea Generator</h3>
                     <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-300">Describe Your Logo</label>
                            <textarea value={logoPrompt} onChange={e => setLogoPrompt(e.target.value)} rows={3} placeholder="e.g., A shield with a stylized raven, neon red and black colors" className="mt-1 w-full bg-neutral-700 border-neutral-600 rounded-md"></textarea>
                        </div>
                        <Button onClick={handleGenerateLogo} disabled={isLogoLoading || !logoPrompt}>
                            {isLogoLoading ? 'Generating...' : 'Generate Logo'}
                        </Button>
                    </div>
                    <div className="mt-6 flex justify-center items-center bg-neutral-900 rounded-lg p-4 h-64">
                         {isLogoLoading ? (
                             <div className="text-center">
                                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-accent mx-auto"></div>
                                <p className="mt-2 text-neutral-400">Conjuring pixels...</p>
                            </div>
                         ) : (
                            <img src={logoUrl} alt="Generated Logo" className="max-h-full max-w-full rounded-md object-contain" />
                         )}
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default BrandStudio;
