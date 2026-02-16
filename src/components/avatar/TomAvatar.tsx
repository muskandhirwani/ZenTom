import React, { useEffect, useState } from 'react';

type TomState = 'idle' | 'listening' | 'speaking' | 'thinking';

interface TomAvatarProps {
    state: TomState;
    outfit: {
        glasses: boolean;
        hat: boolean;
        bowtie: boolean;
        muffler?: boolean;
        tshirt?: boolean;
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
        <div className={`relative w-64 h-64 md:w-80 md:h-80 transition-all duration-500 ${state === 'thinking' ? 'animate-pulse' : ''}`}>
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-2xl">
                <defs>
                    {/* Talking Tom Grey Fur */}
                    <radialGradient id="furGradient" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
                        <stop offset="0%" stopColor="#9CA3AF" />
                        <stop offset="100%" stopColor="#4B5563" />
                    </radialGradient>
                    <radialGradient id="muzzleGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="100%" stopColor="#E5E7EB" />
                    </radialGradient>
                    <radialGradient id="earGradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFD1D1" />
                        <stop offset="100%" stopColor="#F3F4F6" />
                    </radialGradient>
                    <filter id="shadow">
                        <feDropShadow dx="0" dy="2" stdDeviation="2" floodOpacity="0.2" />
                    </filter>
                </defs>

                {/* Breathing Animation Wrapper */}
                <g className="animate-breathe origin-bottom">

                    {/* Humanoid Body (Upright Pear Shape) */}
                    <path d="M 55 195 Q 100 205 145 195 L 140 120 Q 100 110 60 120 Z" fill="url(#furGradient)" stroke="#374151" strokeWidth="1" />

                    {/* Stripes on Body Side */}
                    <g opacity="0.3" stroke="#1F2937" strokeWidth="2" fill="none">
                        <path d="M 60 140 Q 70 145 80 140" />
                        <path d="M 120 140 Q 130 145 140 140" />
                        <path d="M 58 160 Q 68 165 78 160" />
                        <path d="M 122 160 Q 132 165 142 160" />
                    </g>

                    {/* Classic White Chest Patch */}
                    <path d="M 75 130 Q 100 125 125 130 Q 120 180 100 185 Q 80 180 75 130 Z" fill="#F9FAFB" opacity="0.95" />

                    {/* Ears (Talking Tom style - angled out) */}
                    <path d="M 45 55 L 20 5 Q 70 20 85 45 Z" fill="url(#furGradient)" stroke="#374151" strokeWidth="1" />
                    <path d="M 155 55 L 180 5 Q 130 20 115 45 Z" fill="url(#furGradient)" stroke="#374151" strokeWidth="1" />

                    {/* Inner Ears */}
                    <path d="M 52 50 L 35 15 Q 65 30 75 45 Z" fill="url(#earGradient)" />
                    <path d="M 148 50 L 165 15 Q 135 30 125 45 Z" fill="url(#earGradient)" />

                    {/* Humanoid Arms */}
                    <path d="M 55 130 L 30 170" stroke="#4B5563" strokeWidth="10" strokeLinecap="round" />
                    <path d="M 145 130 L 170 170" stroke="#4B5563" strokeWidth="10" strokeLinecap="round" />

                    {/* Head - Large and Roundish */}
                    <ellipse cx="100" cy="75" rx="65" ry="60" fill="url(#furGradient)" stroke="#374151" strokeWidth="1" />

                    {/* Stripes on Head */}
                    <g opacity="0.3" stroke="#1F2937" strokeWidth="2" fill="none">
                        <path d="M 90 25 Q 100 20 110 25" />
                        <path d="M 85 35 Q 100 30 115 35" />
                        <path d="M 45 70 Q 35 75 45 80" />
                        <path d="M 155 70 Q 165 75 155 80" />
                    </g>

                    {/* Eyes - Large, Expressive Green (Talking Tom Signature) */}
                    <g className={blink ? "opacity-0" : ""}>
                        {/* Eye Contours */}
                        <ellipse cx="72" cy="72" rx="16" ry="18" fill="white" stroke="#333" strokeWidth="1" />
                        <ellipse cx="128" cy="72" rx="16" ry="18" fill="white" stroke="#333" strokeWidth="1" />

                        {/* Vibrant Green Iris */}
                        <circle cx="72" cy="73" r="10" fill="#22C55E" />
                        <circle cx="128" cy="73" r="10" fill="#22C55E" />

                        {/* Big Pupils */}
                        <circle cx="72" cy="73" r="5" fill="black" />
                        <circle cx="128" cy="73" r="5" fill="black" />

                        {/* Life Highlights */}
                        <circle cx="75" cy="69" r="3" fill="white" opacity="0.8" />
                        <circle cx="125" cy="69" r="3" fill="white" opacity="0.8" />
                    </g>
                    {/* Blink State */}
                    {blink && (
                        <g stroke="#333" strokeWidth="3" fill="none" strokeLinecap="round">
                            <path d="M 60 72 Q 72 70 84 72" />
                            <path d="M 116 72 Q 128 70 140 72" />
                        </g>
                    )}

                    {/* THE WHITE MUZZLE PATCH (Talking Tom Icon) */}
                    <path d="M 65 115 Q 100 135 135 115 Q 140 90 100 90 Q 60 90 65 115" fill="url(#muzzleGradient)" opacity="0.95" filter="url(#shadow)" />

                    {/* Whisker Bases */}
                    <circle cx="85" cy="110" r="1" fill="#9CA3AF" />
                    <circle cx="85" cy="115" r="1" fill="#9CA3AF" />
                    <circle cx="115" cy="110" r="1" fill="#9CA3AF" />
                    <circle cx="115" cy="115" r="1" fill="#9CA3AF" />

                    {/* Whiskers */}
                    <g stroke="#4B5563" strokeWidth="0.8">
                        <line x1="65" y1="105" x2="15" y2="90" />
                        <line x1="65" y1="110" x2="10" y2="110" />
                        <line x1="135" y1="105" x2="185" y2="90" />
                        <line x1="135" y1="110" x2="190" y2="110" />
                    </g>

                    {/* Nose - Dark Grey Round-Triangle */}
                    <path d="M 94 100 Q 100 95 106 100 Q 100 106 94 100" fill="#374151" />

                    {/* Mouth Line */}
                    {getMouthPath()}

                    {/* T-Shirt */}
                    {outfit.tshirt && (
                        <g>
                            <path d="M 55 130 Q 100 140 145 130 L 140 190 Q 100 200 60 190 Z" fill="#3B82F6" opacity="0.9" />
                            <path d="M 55 130 L 35 145 L 45 155 L 65 140 Z" fill="#3B82F6" />
                            <path d="M 145 130 L 165 145 L 155 155 L 135 140 Z" fill="#3B82F6" />
                        </g>
                    )}

                    {/* Accessories Layer */}
                    {outfit.glasses && (
                        <g>
                            <rect x="54" y="64" width="36" height="20" rx="2" stroke="#1F2937" strokeWidth="2" fill="rgba(147, 197, 253, 0.2)" />
                            <rect x="110" y="64" width="36" height="20" rx="2" stroke="#1F2937" strokeWidth="2" fill="rgba(147, 197, 253, 0.2)" />
                            <line x1="90" y1="74" x2="110" y2="74" stroke="#1F2937" strokeWidth="2" />
                        </g>
                    )}

                    {/* Bowtie */}
                    {outfit.bowtie && (
                        <path d="M 100 128 L 85 118 L 85 138 Z M 100 128 L 115 118 L 115 138 Z" fill="#EF4444" />
                    )}

                    {/* Muffler */}
                    {outfit.muffler && (
                        <g>
                            <path d="M 60 115 Q 100 135 140 115 L 140 130 Q 100 145 60 130 Z" fill="#EF4444" />
                            <path d="M 120 130 L 135 180 L 155 175 L 145 125 Z" fill="#DC2626" />
                        </g>
                    )}

                    {/* Hat */}
                    {outfit.hat && (
                        <g>
                            <ellipse cx="100" cy="35" rx="60" ry="15" fill="#374151" />
                            <rect x="65" y="-5" width="70" height="40" rx="5" fill="#374151" />
                            <rect x="65" y="20" width="70" height="8" fill="#EF4444" />
                        </g>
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
