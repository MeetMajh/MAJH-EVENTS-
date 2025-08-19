
import React, { useState, useEffect, useRef, useCallback } from 'react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Icon from '../components/icons/Icon';

type Theme = 'MAJH Default' | 'Cyberpunk' | 'Minimal';
type PanelTab = 'Themes' | 'Overlays' | 'Alerts' | 'Destinations';

const themeStyles: Record<Theme, { border: string; liveBadge: string }> = {
    'MAJH Default': { border: 'border-brand-primary', liveBadge: 'bg-brand-primary' },
    'Cyberpunk': { border: 'border-brand-accent', liveBadge: 'bg-brand-accent text-black' },
    'Minimal': { border: 'border-neutral-400', liveBadge: 'bg-neutral-300 text-black' },
};

// Simple platform icons
const TwitchIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current"><title>Twitch</title><path d="M11.571 4.714h1.715v5.143H11.57zM6 4.714h1.714v5.143H6zM11.889 2 6 6.133v12.445h4.714v3.428h2.286l2.285-3.428h3.429l4.571-4.572V2zM22.286 13l-3.429 3.429h-4.571l-2.571 2.571V16.43H6.857V3.428h13.715z"/></svg>;
const YouTubeIcon = () => <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 fill-current"><title>YouTube</title><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>;

const LivestreamStudio: React.FC = () => {
    const [isLive, setIsLive] = useState(false);
    const [streamKey, setStreamKey] = useState('');
    const [streamTitle, setStreamTitle] = useState('My Awesome Stream!');
    const [activeTab, setActiveTab] = useState<PanelTab>('Themes');
    const [selectedTheme, setSelectedTheme] = useState<Theme>('MAJH Default');
    const [customOverlays, setCustomOverlays] = useState<string[]>([]);
    const [alerts, setAlerts] = useState({ follower: true, subscriber: false, donation: true });
    const [destinations, setDestinations] = useState({ twitch: true, youtube: false });
    
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        // Generate a mock stream key
        setStreamKey(`live_${crypto.randomUUID().replace(/-/g, '')}`);

        // Setup webcam
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
            navigator.mediaDevices.getUserMedia({ video: true })
                .then((stream) => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                        videoRef.current.play();
                    }
                })
                .catch(err => console.error("Error accessing webcam:", err));
        }
    }, []);

    const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.files && event.target.files[0]) {
            const file = event.target.files[0];
            setCustomOverlays(prev => [...prev, URL.createObjectURL(file)]);
        }
    };
    
    const copyToClipboard = useCallback(() => {
        navigator.clipboard.writeText(streamKey).then(() => alert('Stream key copied!'));
    }, [streamKey]);

    return (
        <div className="space-y-8">
            <h2 className="text-3xl font-bold text-white">Livestream Studio</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left/Main Column */}
                <div className="lg:col-span-2 space-y-6">
                    <Card className={`relative border-2 ${themeStyles[selectedTheme].border} transition-all duration-300`}>
                        <div className="aspect-video bg-black rounded-md overflow-hidden relative">
                             <video ref={videoRef} muted className="w-full h-full object-cover" />
                             {isLive && (
                                <div className={`absolute top-4 left-4 flex items-center space-x-2`}>
                                    <span className={`px-3 py-1 text-sm font-bold rounded ${themeStyles[selectedTheme].liveBadge}`}>LIVE</span>
                                    <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
                                </div>
                             )}
                             {customOverlays.map((src, i) => (
                                <img key={i} src={src} className="absolute top-0 left-0 w-full h-full object-contain pointer-events-none" alt="Custom overlay"/>
                             ))}
                             {(alerts.follower || alerts.subscriber || alerts.donation) && (
                                <div className="absolute bottom-4 right-4 bg-black/50 p-2 rounded text-xs text-white">Alerts Active</div>
                             )}
                        </div>
                    </Card>
                    <Card>
                        <h3 className="text-lg font-bold text-white mb-4">Stream Info & Connection</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-neutral-300">Stream Title</label>
                                <input type="text" value={streamTitle} onChange={e => setStreamTitle(e.target.value)} className="mt-1 block w-full bg-neutral-700 border-neutral-600 rounded-md shadow-sm focus:ring-brand-primary focus:border-brand-primary" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-neutral-300">Stream Key (for OBS/PC)</label>
                                <div className="flex items-center mt-1">
                                    <input type="text" readOnly value={streamKey} className="w-full bg-neutral-900 border-neutral-600 rounded-l-md font-mono text-sm" />
                                    <Button variant="secondary" onClick={copyToClipboard} className="rounded-l-none">Copy</Button>
                                </div>
                                <p className="text-xs text-neutral-500 mt-2">Use this key in your broadcast software (e.g., OBS, Streamlabs) to connect to MAJH Events. Server URL: rtmp://live.majh.events/app</p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    <Card>
                        <Button variant="primary" className="w-full text-lg py-3" onClick={() => setIsLive(!isLive)}>
                            {isLive ? 'End Stream' : 'Go Live'}
                        </Button>
                    </Card>
                    <Card>
                        <div className="flex border-b border-neutral-700">
                            {(['Themes', 'Overlays', 'Alerts', 'Destinations'] as PanelTab[]).map(tab => (
                                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-4 py-2 text-sm font-medium transition ${activeTab === tab ? 'text-brand-accent border-b-2 border-brand-accent' : 'text-neutral-400'}`}>
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="py-4">
                            {activeTab === 'Themes' && (
                                <div className="space-y-2">
                                    <h4 className="font-bold text-white mb-2">Branded Themes</h4>
                                    {Object.keys(themeStyles).map((theme) => (
                                        <label key={theme} className="flex items-center space-x-3 p-2 rounded-md hover:bg-neutral-700 cursor-pointer">
                                            <input type="radio" name="theme" checked={selectedTheme === theme} onChange={() => setSelectedTheme(theme as Theme)} className="form-radio bg-neutral-900 border-neutral-600 text-brand-primary focus:ring-brand-primary" />
                                            <span>{theme}</span>
                                        </label>
                                    ))}
                                </div>
                            )}
                            {activeTab === 'Overlays' && (
                                <div>
                                    <h4 className="font-bold text-white mb-2">Custom Overlays</h4>
                                    <Button as="label" variant="secondary" className="w-full cursor-pointer">
                                        Upload Image
                                        <input type="file" accept="image/png, image/jpeg" className="hidden" onChange={handleFileUpload} />
                                    </Button>
                                    <div className="mt-4 grid grid-cols-2 gap-2">
                                        {customOverlays.map((src, i) => (
                                            <img key={i} src={src} alt="overlay preview" className="rounded-md bg-neutral-900"/>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {activeTab === 'Alerts' && (
                                <div className="space-y-2">
                                    <h4 className="font-bold text-white mb-2">Stream Alerts</h4>
                                    {Object.keys(alerts).map(key => (
                                        <label key={key} className="flex items-center justify-between p-2 rounded-md hover:bg-neutral-700 cursor-pointer">
                                            <span className="capitalize">{key} Alert</span>
                                            <input type="checkbox" checked={alerts[key as keyof typeof alerts]} onChange={() => setAlerts(p => ({...p, [key]: !p[key as keyof typeof alerts]}))} className="form-checkbox h-5 w-5 bg-neutral-900 border-neutral-600 text-brand-primary rounded focus:ring-brand-primary" />
                                        </label>
                                    ))}
                                </div>
                            )}
                            {activeTab === 'Destinations' && (
                                <div className="space-y-3">
                                    <h4 className="font-bold text-white mb-2">Stream To</h4>
                                     <label className="flex items-center justify-between p-2 rounded-md hover:bg-neutral-700 cursor-pointer">
                                        <div className="flex items-center space-x-3 text-purple-400"><TwitchIcon /> <span>Twitch</span></div>
                                        <input type="checkbox" checked={destinations.twitch} onChange={() => setDestinations(p => ({...p, twitch: !p.twitch}))} className="form-checkbox h-5 w-5 bg-neutral-900 border-neutral-600 text-brand-primary rounded focus:ring-brand-primary" />
                                    </label>
                                     <label className="flex items-center justify-between p-2 rounded-md hover:bg-neutral-700 cursor-pointer">
                                        <div className="flex items-center space-x-3 text-red-500"><YouTubeIcon /> <span>YouTube</span></div>
                                        <input type="checkbox" checked={destinations.youtube} onChange={() => setDestinations(p => ({...p, youtube: !p.youtube}))} className="form-checkbox h-5 w-5 bg-neutral-900 border-neutral-600 text-brand-primary rounded focus:ring-brand-primary" />
                                    </label>
                                </div>
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default LivestreamStudio;
