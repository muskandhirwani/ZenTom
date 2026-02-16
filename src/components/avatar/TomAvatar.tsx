import React, { useEffect, useState } from 'react';

type TomState = 'idle' | 'listening' | 'speaking' | 'thinking';

interface TomAvatarProps {
    state: TomState;
    outfit: {
        glasses: boolean;
        hat: boolean;
        bowtie: boolean;
    };
}

const TomAvatar: React.FC<TomAvatarProps> = ({ state, outfit }) => {
    const [blink, setBlink] = useState(false);

    // Blinking logic
    useEffect(() => {
        const interval = setInterval(() => {
            setBlink(true);
            setTimeout(() => setBlink(false), 200);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    // Mouth animation logic based on state
    const getMouthPath = () => {
        if (state === 'speaking') {
            return <ellipse cx="100" cy="140" rx="15" ry="10" fill="#333" className="animate-talk" />
        }
        if (state === 'listening') {
            return <path d="M 85 140 Q 100 150 115 140" stroke="#333" strokeWidth="3" fill="none" />
        }
        return <path d="M 85 140 Q 100 145 115 140" stroke="#333" strokeWidth="3" fill="none" />
    }

    return (
        <div className={`relative w-64 h-64 transition-transform duration-500 ${state === 'listening' ? 'scale-110' : ''}`}>
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-xl">
                {/* Breathing Animation Wrapper */}
                <g className="animate-breathe origin-bottom">

                    {/* Body */}
                    <ellipse cx="100" cy="180" rx="60" ry="70" fill="#9CA3AF" />

                    {/* Head */}
                    <circle cx="100" cy="100" r="50" fill="#9CA3AF" />

                    {/* Ears */}
                    <path d="M 60 70 L 50 20 L 90 60 Z" fill="#9CA3AF" />
                    <path d="M 140 70 L 150 20 L 110 60 Z" fill="#9CA3AF" />

                    {/* Inner Ears */}
                    <path d="M 65 65 L 58 35 L 85 60 Z" fill="#F3F4F6" />
                    <path d="M 135 65 L 142 35 L 115 60 Z" fill="#F3F4F6" />

                    {/* Eyes */}
                    <g transform={blink ? "scale(1, 0.1) translate(0, 900)" : ""}>
                        <circle cx="80" cy="90" r="8" fill="white" />
                        <circle cx="120" cy="90" r="8" fill="white" />
                        <circle cx="80" cy="90" r="3" fill="black" />
                        <circle cx="120" cy="90" r="3" fill="black" />
                    </g>

                    {/* Nose */}
                    <circle cx="100" cy="115" r="4" fill="pink" />

                    {/* Mouth */}
                    {getMouthPath()}

                    {/* Accessories Layer */}
                    {outfit.glasses && (
                        <g>
                            <circle cx="80" cy="90" r="15" stroke="black" strokeWidth="2" fill="rgba(255,255,255,0.3)" />
                            <circle cx="120" cy="90" r="15" stroke="black" strokeWidth="2" fill="rgba(255,255,255,0.3)" />
                            <line x1="95" y1="90" x2="105" y2="90" stroke="black" strokeWidth="2" />
                        </g>
                    )}

                    {/* Bowtie */}
                    {outfit.bowtie && (
                        <path d="M 100 160 L 80 150 L 80 170 Z M 100 160 L 120 150 L 120 170 Z" fill="#EF4444" />
                    )}

                    {/* Hat */}
                    {outfit.hat && (
                        <path d="M 50 60 L 150 60 L 130 10 L 70 10 Z" fill="#1F2937" />
                    )}
                </g>
            </svg>

            {/* State Indicator Particle */}
            {state === 'thinking' && (
                <div className="absolute top-0 right-10 animate-pulse text-2xl">💭</div>
            )}
        </div>
    );
};

export default TomAvatar;
