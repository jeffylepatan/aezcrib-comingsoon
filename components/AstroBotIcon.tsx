import React from 'react';

const AstroBotIcon: React.FC = () => {
    return (
        <div className="relative w-48 h-48 animate-[bounce_3s_ease-in-out_infinite]">
            {/* Shadow */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-4 bg-black/30 rounded-full filter blur-md"></div>
            
            {/* Bot Body */}
            <svg viewBox="0 0 200 200" className="absolute inset-0 w-full h-full">
                {/* Antenna */}
                <line x1="100" y1="10" x2="100" y2="40" stroke="#94a3b8" strokeWidth="4" />
                <circle cx="100" cy="10" r="8" fill="#06b6d4" className="animate-pulse" />

                {/* Helmet */}
                <circle cx="100" cy="80" r="50" fill="#1e293b" stroke="#334155" strokeWidth="4" />
                <rect x="70" y="65" width="60" height="30" rx="10" fill="#0f172a" />
                <circle cx="100" cy="80" r="3" fill="#fde047" className="animate-ping" />

                {/* Body */}
                <rect x="60" y="120" width="80" height="50" rx="20" fill="#334155" stroke="#475569" strokeWidth="4" />

                {/* Feet */}
                <rect x="70" y="165" width="20" height="15" rx="5" fill="#1e293b" />
                <rect x="110" y="165" width="20" height="15" rx="5" fill="#1e293b" />
            </svg>
        </div>
    );
};

export default AstroBotIcon;
