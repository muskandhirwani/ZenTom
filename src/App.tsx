import { useState } from 'react';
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
        onStateChange: setTomState
    });

    return (
        <main className="relative w-full h-full flex flex-col items-center justify-center p-4">

            {/* Tom Avatar Section */}
            <div className="flex flex-col items-center mb-8 relative z-10">
                <TomAvatar state={tomState} outfit={outfit} />

                {/* Status Bubble */}
                <div className={`mt-6 px-6 py-2 rounded-full glass-panel text-sm font-medium transition-all duration-300 ${tomState !== 'idle' ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-2'}`}>
                    {tomState === 'listening' && "I'm listening..."}
                    {tomState === 'thinking' && "Thinking..."}
                    {tomState === 'speaking' && "Speaking..."}
                </div>
            </div>

            {/* Conversation / Transcript Area */}
            <div className="w-full max-w-md h-32 overflow-y-auto glass-panel p-4 mb-6 flex flex-col-reverse text-center text-sm">
                {transcript && <div className="text-gray-500 italic">"{transcript}"</div>}
                {messages.slice(-1).map((msg, i) => (
                    <div key={i} className={`mb-2 ${msg.role === 'tom' ? 'text-primary' : 'text-gray-600'}`}>
                        <strong>{msg.role === 'tom' ? 'Tom' : 'You'}:</strong> {msg.text}
                    </div>
                ))}
                {messages.length === 0 && <div className="text-gray-400">Tap the mic to start chatting...</div>}
            </div>

            {/* Controls */}
            <div className="flex flex-col items-center gap-4 z-20 w-full max-w-md">
                <button
                    onClick={startListening}
                    disabled={isListening}
                    className={`btn w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-lg transition-all ${isListening ? 'bg-red-500 animate-pulse' : 'bg-primary hover:bg-green-600'}`}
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
                    className="flex w-full gap-2 px-4"
                >
                    <input
                        name="textInput"
                        type="text"
                        placeholder="Or type here..."
                        className="flex-1 p-3 rounded-full border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm bg-white/80 backdrop-blur-sm"
                    />
                    <button type="submit" className="btn px-6 rounded-full shadow-sm">
                        Send
                    </button>
                </form>
            </div>

            {/* Customization Panel */}
            <CustomizationPanel
                outfit={outfit}
                setOutfit={setOutfit}
                voice={selectedVoice}
                setVoice={setSelectedVoice}
                availableVoices={voices}
            />

        </main>
    )
}

export default App
