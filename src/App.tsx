import { useState, useEffect } from 'react';
import TomAvatar from './components/avatar/TomAvatar';
import CustomizationPanel from './components/ui/CustomizationPanel';
import { useVoiceInteraction } from './hooks/useVoiceInteraction';

type TomState = 'idle' | 'listening' | 'speaking' | 'thinking';

function App() {
    const [tomState, setTomState] = useState<TomState>('idle');
    const [outfit, setOutfit] = useState({
        glasses: false,
        hat: false,
        bowtie: false
    });
    const [theme, setTheme] = useState('default');
    const [language, setLanguage] = useState('en-US');

    // Apply theme to body
    useEffect(() => {
        document.body.className = theme === 'default' ? '' : `theme-${theme}`;
    }, [theme]);

    const {
        isListening,
        transcript,
        messages,
        voices,
        selectedVoice,
        setSelectedVoice,
        startListening,
        handleUserMessage
    } = useVoiceInteraction({
        onStateChange: setTomState,
        language: language
    });

    return (
        <main className="relative w-full min-h-screen flex flex-col items-center justify-start p-4 md:p-8 pt-12 md:pt-20">

            {/* Background Scenes */}
            <div className={`bg-scene transition-all duration-700 theme-${theme}`}>
                <div className="living-room"></div>
                <div className="mountains"></div>
                <div className="bonfire">
                    <div className="flame"></div>
                </div>
            </div>

            {/* Background Decoration (Glows) */}
            <div className="fixed inset-0 pointer-events-none opacity-40 -z-10">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary filter blur-[100px] rounded-full transition-all duration-500"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary filter blur-[100px] rounded-full transition-all duration-500"></div>
            </div>

            {/* Tom Avatar Section */}
            <div className="flex flex-col items-center mb-6 md:mb-12 relative z-10">
                <div className="transform scale-75 md:scale-100 transition-transform">
                    <TomAvatar
                        state={tomState}
                        outfit={{
                            ...outfit,
                            muffler: theme === 'cold',
                            tshirt: theme === 'warm'
                        }}
                    />
                </div>

                {/* Status Bubble */}
                <div className={`mt-4 px-6 py-2 rounded-full glass-panel text-sm font-medium transition-all duration-300 shadow-sm ${tomState !== 'idle' ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'}`}>
                    {tomState === 'listening' && "I'm listening..."}
                    {tomState === 'thinking' && "Thinking..."}
                    {tomState === 'speaking' && "Speaking..."}
                </div>
            </div>

            {/* Conversation / Transcript Area */}
            <div className="w-full max-w-md h-40 md:h-52 overflow-y-auto glass-panel p-4 mb-6 flex flex-col gap-3 text-sm md:text-base border border-white/20 scroll-smooth">
                {messages.length === 0 && !transcript && (
                    <div className="flex-1 flex items-center justify-center text-gray-400">
                        Tap the mic or type to start your vibe-check...
                    </div>
                )}
                {messages.map((msg, i) => (
                    <div
                        key={i}
                        className={`p-3 rounded-2xl max-w-[85%] shadow-md ${msg.role === 'tom'
                            ? 'bg-white/90 self-start text-primary font-medium border-bl-none'
                            : 'bg-primary text-white self-end border-br-none'
                            }`}
                    >
                        <strong>{msg.role === 'tom' ? 'Tom' : 'You'}:</strong> {msg.text}
                    </div>
                ))}
                {transcript && (
                    <div className="p-3 rounded-2xl max-w-[85%] bg-white/50 self-end text-gray-500 italic animate-pulse">
                        "{transcript}"
                    </div>
                )}
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center gap-6 z-20 w-full max-w-md mb-8">
                <button
                    onClick={startListening}
                    disabled={isListening}
                    className={`btn w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl shadow-xl transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'bg-primary hover:scale-105 active:scale-95'}`}
                >
                    {isListening ? '👂' : '🎙️'}
                </button>

                {/* Text Input */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        const form = e.target as HTMLFormElement;
                        const input = form.elements.namedItem('textInput') as HTMLInputElement;
                        if (input.value.trim()) {
                            handleUserMessage(input.value.trim());
                            input.value = '';
                        }
                    }}
                    className="flex w-full gap-2 px-2 md:px-0"
                >
                    <input
                        name="textInput"
                        type="text"
                        placeholder="Spill the tea here..."
                        className="flex-1 p-4 rounded-2xl border border-white/30 focus:outline-none focus:ring-2 focus:ring-primary shadow-lg bg-white/70 backdrop-blur-md"
                    />
                    <button type="submit" className="btn px-8 rounded-2xl shadow-lg font-bold">
                        Slay
                    </button>
                </form>
            </div>

            {/* Customization Panel */}
            <div className="w-full max-w-2xl mt-auto pb-4 z-10">
                <CustomizationPanel
                    outfit={outfit}
                    setOutfit={setOutfit}
                    voice={selectedVoice}
                    setVoice={setSelectedVoice}
                    availableVoices={voices}
                    theme={theme}
                    setTheme={setTheme}
                    language={language}
                    setLanguage={setLanguage}
                />
            </div>

        </main>
    )
}

export default App
