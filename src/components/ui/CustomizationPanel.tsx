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
    theme: string;
    setTheme: (theme: string) => void;
    language: string;
    setLanguage: (lang: string) => void;
}

const CustomizationPanel: React.FC<CustomizationPanelProps> = ({
    outfit, setOutfit, voice, setVoice, availableVoices, theme, setTheme, language, setLanguage
}) => {

    const toggleItem = (item: keyof typeof outfit) => {
        setOutfit(prev => ({ ...prev, [item]: !prev[item] }));
    };

    // Filter voices based on language (en or hi)
    const filteredVoices = availableVoices.filter(v =>
        v.lang.startsWith(language.split('-')[0])
    );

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

            <div className="mb-4">
                <label className="block text-sm font-medium mb-3 pl-1 text-center">Input Language</label>
                <div className="flex justify-between items-center bg-white/20 p-1 rounded-full relative overflow-hidden">
                    {[
                        { id: 'en-US', label: 'English' },
                        { id: 'hi-IN', label: 'Hindi' }
                    ].map((l) => (
                        <button
                            key={l.id}
                            onClick={() => setLanguage(l.id)}
                            className={`flex-1 py-1 px-3 rounded-full text-xs font-bold transition-all z-10 ${language === l.id ? 'text-white' : 'text-gray-600'}`}
                        >
                            {l.label}
                        </button>
                    ))}
                    <div
                        className="absolute bg-primary h-6 rounded-full transition-all duration-300 shadow-sm"
                        style={{
                            width: '50%',
                            left: `${language === 'en-US' ? '0' : '50'}%`
                        }}
                    ></div>
                </div>
            </div>

            <div className="mb-2">
                <label className="block text-sm font-medium mb-1 pl-1">Voice Preference</label>
                <select
                    className="w-full p-2 rounded-lg bg-white/50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary mb-4"
                    value={voice?.name || ''}
                    onChange={(e) => {
                        const selected = availableVoices.find(v => v.name === e.target.value);
                        if (selected) setVoice(selected);
                    }}
                >
                    {(filteredVoices.length > 0 ? filteredVoices : availableVoices).map(v => (
                        <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>
                    ))}
                </select>
            </div>

            <div className="mb-2">
                <label className="block text-sm font-medium mb-3 pl-1 text-center">World Theme</label>
                <div className="flex justify-between items-center bg-white/20 p-1 rounded-full relative overflow-hidden">
                    {['default', 'cold', 'warm'].map((t) => (
                        <button
                            key={t}
                            onClick={() => setTheme(t)}
                            className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all z-10 ${theme === t ? 'text-white' : 'text-gray-600'}`}
                        >
                            {t.toUpperCase()}
                        </button>
                    ))}
                    <div
                        className="absolute bg-primary h-8 rounded-full transition-all duration-300 shadow-md"
                        style={{
                            width: '33.33%',
                            left: `${['default', 'cold', 'warm'].indexOf(theme) * 33.33}%`
                        }}
                    ></div>
                </div>
            </div>
        </div>
    );
};

export default CustomizationPanel;
