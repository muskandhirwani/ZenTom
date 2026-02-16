import { useState, useEffect, useRef } from 'react';

type TomState = 'idle' | 'listening' | 'speaking' | 'thinking';

interface UseVoiceInteractionProps {
    onStateChange: (state: TomState) => void;
    language: string;
}

export const useVoiceInteraction = ({ onStateChange, language }: UseVoiceInteractionProps) => {
    const [messages, setMessages] = useState<{ role: 'user' | 'tom', text: string }[]>([]);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');

    // Ref for recognition instance
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognitionRef = useRef<any>(null);
    const processingRef = useRef(false);

    // Voice Synthesis State
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);

    // Initialize Voices
    useEffect(() => {
        const updateVoices = () => {
            const available = window.speechSynthesis.getVoices();
            setVoices(available);

            // Try to find a voice that matches the current language
            const langVoice = available.find(v => v.lang.startsWith(language.split('-')[0]));
            const defaultVoice = langVoice || available.find(v => v.name.includes('Google US English')) || available[0];

            if (defaultVoice && (!selectedVoice || !selectedVoice.lang.startsWith(language.split('-')[0]))) {
                setSelectedVoice(defaultVoice);
            }
        };

        window.speechSynthesis.onvoiceschanged = updateVoices;
        updateVoices();
    }, [selectedVoice, language]);

    // Initialize Recognition
    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

            if (!recognitionRef.current) {
                recognitionRef.current = new SpeechRecognition();
                recognitionRef.current.continuous = false;
                recognitionRef.current.interimResults = true;

                recognitionRef.current.onstart = () => {
                    setIsListening(true);
                    processingRef.current = false;
                    onStateChange('listening');
                };

                recognitionRef.current.onend = () => {
                    setIsListening(false);
                    if (!processingRef.current) {
                        onStateChange('idle');
                    }
                };

                recognitionRef.current.onresult = (event: any) => {
                    const current = event.resultIndex;
                    const result = event.results[current];
                    const text = result[0].transcript;
                    setTranscript(text);

                    if (result.isFinal) {
                        processingRef.current = true;
                        handleUserMessage(text);
                    }
                };
            }

            // Update language dynamically
            recognitionRef.current.lang = language;
        }
    }, [language]);

    const speak = (text: string) => {
        if (!text) return;

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        if (selectedVoice) utterance.voice = selectedVoice;

        utterance.rate = 0.9;
        utterance.pitch = 0.9;

        utterance.onstart = () => onStateChange('speaking');
        utterance.onend = () => onStateChange('idle');

        window.speechSynthesis.speak(utterance);
    };

    const handleUserMessage = async (text: string) => {
        setMessages(prev => [...prev, { role: 'user', text }]);
        onStateChange('thinking');

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: text })
            });

            const data = await response.json();
            const aiResponse = data.response;

            setMessages(prev => [...prev, { role: 'tom', text: aiResponse }]);
            speak(aiResponse);

        } catch (error) {
            console.error("API Error", error);
            speak("I'm having trouble connecting right now.");
            onStateChange('idle');
        }
    };

    const startListening = () => {
        try {
            recognitionRef.current?.start();
        } catch (e) {
            console.error("Mic start error", e);
        }
    };

    return {
        isListening,
        transcript,
        messages,
        voices,
        selectedVoice,
        setSelectedVoice,
        startListening,
        speak,
        handleUserMessage
    };
};
