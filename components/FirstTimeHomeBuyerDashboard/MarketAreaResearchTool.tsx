import React, { useState } from 'react';
import { MapPin, Briefcase, GraduationCap, TreeDeciduous, Search, Star, ShieldCheck } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const MarketAreaResearchTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [zipCode, setZipCode] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<null | {
        score: number,
        neighborhood: string,
        density: number,
        status: 'RED' | 'YELLOW' | 'GREEN',
        pros: string[]
    }>(null);

    const handleAnalyze = () => {
        setIsAnalyzing(true);

        // Institutional Arbitrage Simulation
        setTimeout(() => {
            const isWealthTrap = zipCode.toLowerCase().includes('austin') || zipCode.includes('78701');
            const isGoldMine = zipCode.toLowerCase().includes('san antonio') || zipCode.includes('78205');

            let density = 0.06; // Default
            if (isWealthTrap) density = 0.056;
            if (isGoldMine) density = 0.073;

            const status = density > 0.07 ? 'GREEN' : density > 0.055 ? 'YELLOW' : 'RED';
            const score = Math.floor(density * 1000);
            const neighborhood = isGoldMine ? 'Pearl District / Downtown' : isWealthTrap ? 'Downtown Austin Core' : 'Analized Sector';

            const pros = isGoldMine
                ? ['High Arbitrage Density (+30%)', 'Safe Appreciation Alpha', 'Institutional Buy-Box Match']
                : ['Premium Branding', 'Low Yield Efficiency', 'Market Saturation Warning'];

            setResult({ score, neighborhood, density, status, pros });
            setIsAnalyzing(false);

            const verdict = status === 'GREEN' ? 'VICTORIA' : status === 'YELLOW' ? 'CAUTION' : 'DANGER';
            onCalculate(`Market Scan [${zipCode}]: ${verdict} - Arbitrage Density: ${(density * 100).toFixed(1)}%`);
        }, 1500);
    };

    return (
        <div className="space-y-8">
            <div className="bunker-glass p-8 rounded-[2.5rem] border-white/5 relative overflow-hidden">
                {/* AI Pulse Background Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 blur-[80px] rounded-full -mr-32 -mt-32" />

                <div className="relative z-10">
                    <h3 className="text-2xl font-montserrat font-black text-white mb-2 uppercase tracking-tight">Market Scouter <span className="text-amber-500">v1.2</span></h3>
                    <p className="text-slate-400 text-sm mb-8 font-medium">Protocolo de Arbitraje Institucional: ZIP-Level Density Map.</p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <div className="bg-slate-900/40 p-5 rounded-2xl border border-white/5">
                                <label className="text-[10px] font-black text-amber-500 uppercase tracking-[0.2em] mb-3 block">Target ZIP / City</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                                    <input
                                        type="text"
                                        placeholder="Enter Area (e.g. 78205)"
                                        value={zipCode}
                                        onChange={(e) => setZipCode(e.target.value)}
                                        className="w-full bg-slate-950/50 border border-white/10 rounded-xl py-3 pl-11 pr-4 text-white placeholder:text-slate-600 focus:border-amber-500/50 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <button
                                onClick={handleAnalyze}
                                disabled={!zipCode || isAnalyzing}
                                className={`w-full py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all flex items-center justify-center gap-3 ${isAnalyzing ? 'bg-slate-800 text-slate-500' : 'bg-amber-500 text-slate-950 hover:bg-amber-400 shadow-[0_10px_20px_rgba(234,179,8,0.2)]'}`}
                            >
                                {isAnalyzing ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                                        Scanning...
                                    </>
                                ) : (
                                    <>
                                        <Search className="w-4 h-4" />
                                        Analyze Arbitrage
                                    </>
                                )}
                            </button>
                        </div>

                        <div className="flex flex-col">
                            {result ? (
                                <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                                    {/* AI Neighborhood Pulse Widget */}
                                    <div className={`p-6 rounded-3xl border ${result.status === 'GREEN' ? 'bg-emerald-500/5 border-emerald-500/20' : result.status === 'YELLOW' ? 'bg-amber-500/5 border-amber-500/20' : 'bg-red-500/5 border-red-500/20'}`}>
                                        <div className="flex items-center justify-between mb-6">
                                            <div>
                                                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">AI Pulse Verdict</div>
                                                <div className="text-2xl font-montserrat font-black text-white uppercase">{result.neighborhood}</div>
                                            </div>
                                            <div className={`text-3xl font-black p-4 rounded-2xl border ${result.status === 'GREEN' ? 'text-emerald-400 border-emerald-500/30 shadow-[0_0_20px_rgba(16,185,129,0.2)]' : result.status === 'YELLOW' ? 'text-amber-400 border-amber-500/30' : 'text-red-400 border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.2)]'}`}>
                                                {(result.density * 100).toFixed(1)}%
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 gap-2">
                                            {result.pros.map((pro, i) => (
                                                <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                                                    <ShieldCheck className={`w-4 h-4 ${result.status === 'GREEN' ? 'text-emerald-400' : 'text-amber-400'}`} />
                                                    <span className="text-xs font-bold text-slate-200 uppercase tracking-tight">{pro}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {result.status === 'GREEN' && onComplete && (
                                        <button
                                            onClick={onComplete}
                                            className="w-full py-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-emerald-500/20 transition-all"
                                        >
                                            Certify Area & Proceed
                                        </button>
                                    )}
                                </div>
                            ) : (
                                <div className="h-full min-h-[200px] border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center text-slate-600">
                                    <MapPin className="w-12 h-12 mb-4 opacity-10" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.2em]">Awaiting Area Signature</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const PrioritySlider = ({ icon, label, value, onChange }: { icon: React.ReactNode, label: string, value: number, onChange: (v: number) => void }) => (
    <div>
        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <div className="flex items-center gap-2">
                {icon}
                <span>{label}</span>
            </div>
            <span className="font-mono text-blue-400">{value}/10</span>
        </div>
        <input
            type="range"
            min="1"
            max="10"
            value={value}
            onChange={(e) => onChange(Number(e.target.value))}
            className="w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
    </div>
);

export default MarketAreaResearchTool;
