import React from 'react';

interface CustomizationPanelProps {
    outfit: {
        glasses: boolean;
        hat: boolean;
        bowtie: boolean;
    };
    setOutfit: React.Dispatch<React.SetStateAction<{
        glasses: boolean;
        hat: boolean;
        bowtie: boolean;
    }>>;
    voice: SpeechSynthesisVoice | null;
    setVoice: (voice: SpeechSynthesisVoice) => void;
    availableVoices: SpeechSynthesisVoice[];
}

const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
    outfit, setOutfit, voice, setVoice, availableVoices
}) => {

    const toggleItem = (item: keyof typeof outfit) => {
        setOutfit(prev => ({ ...prev, [item]: !prev[item] }));
    };

    return (
        <div className="glass-panel p-6 w-full max-w-md mt-6 animate-slide-up">
            <h3 className="text-xl font-semibold mb-4 text-center">Customize Your Companion</h3>

            <div className="flex justify-center gap-4 mb-6">
                <button
                    onClick={() => toggleItem('glasses')}
                    className={`flex flex-col items-center p-3 rounded-xl transition-colors ${outfit.glasses ? 'bg-primary/20 ring-2 ring-primary' : 'bg-white/10'}`}
                >
                    <span className="text-2xl">👓</span>
                    <span className="text-sm mt-1">Smart</span>
                </button>
                <button
                    onClick={() => toggleItem('hat')}
                    className={`flex flex-col items-center p-3 rounded-xl transition-colors ${outfit.hat ? 'bg-primary/20 ring-2 ring-primary' : 'bg-white/10'}`}
                >
                    <span className="text-2xl">🎩</span>
                    <span className="text-sm mt-1">Dapper</span>
                </button>
                <button
                    onClick={() => toggleItem('bowtie')}
                    className={`flex flex-col items-center p-3 rounded-xl transition-colors ${outfit.bowtie ? 'bg-primary/20 ring-2 ring-primary' : 'bg-white/10'}`}
                >
                    <span className="text-2xl">🎀</span>
                    <span className="text-sm mt-1">Classy</span>
                </button>
            </div>

            <div className="mb-2">
                <label className="block text-sm font-medium mb-1 pl-1">Voice Preference</label>
                <select
                    className="w-full p-2 rounded-lg bg-white/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary"
                    value={voice?.name || ''}
                    onChange={(e) => {
                        const selected = availableVoices.find(v => v.name === e.target.value);
                        if (selected) setVoice(selected);
                    }}
                >
                    {availableVoices.map(v => (
                        <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                    ))}
                </select>
            </div>
        </div>
    );
};

export default CustomizationPanel;
