import React from 'react';

const BunkerDecorations: React.FC = () => {
    return (
        <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
            {/* Orb 1 (Oro): Positioned top-left */}
            <div
                className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-500/10 blur-[120px] rounded-full animate-pulse"
                style={{ mixBlendMode: 'screen' }}
            />

            {/* Orb 2 (Navy): Positioned center-right */}
            <div
                className="absolute top-1/2 right-[-5%] -translate-y-1/2 w-[450px] h-[450px] bg-blue-600/10 blur-[100px] rounded-full"
                style={{ mixBlendMode: 'screen' }}
            />

            {/* Orb 3 (Soft Glow): Positioned bottom-center, intended to be behind AuditSummaryCard area */}
            <div
                className="absolute bottom-[5%] left-1/2 -translate-x-1/2 w-[400px] h-[400px] bg-white/5 blur-[80px] rounded-full"
                style={{ mixBlendMode: 'screen' }}
            />

            {/* Structural Proof: Sublte Grid (Refined) */}
            <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
                    backgroundSize: '60px 60px'
                }}
            />
        </div>
    );
};

export default BunkerDecorations;
