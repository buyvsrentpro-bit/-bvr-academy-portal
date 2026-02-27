import React from 'react';

const BunkerOrbs: React.FC = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {/* Orb 1: Institutional Gold */}
            <div
                className="absolute top-[-10%] left-[-10%] w-[800px] h-[800px] bg-[#eab308]/10 blur-[120px] rounded-full animate-pulse"
                style={{ mixBlendMode: 'screen' }}
            />

            {/* Orb 2: Security Navy */}
            <div
                className="absolute bottom-[-10%] right-[-5%] w-[700px] h-[700px] bg-[#1e293b]/20 blur-[120px] rounded-full"
                style={{ mixBlendMode: 'screen' }}
            />

            {/* Orb 3: Central Depth */}
            <div
                className="absolute top-1/2 left-1/3 w-[500px] h-[500px] bg-[#1e293b]/10 blur-[100px] rounded-full transition-all duration-[5000ms]"
                style={{ mixBlendMode: 'screen' }}
            />

            {/* Structural Proof Grid */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />
        </div>
    );
};

export default BunkerOrbs;
