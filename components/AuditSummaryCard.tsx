import React from 'react';
import { Play, TrendingDown, DollarSign, ShieldCheck, AlertTriangle, Zap, ArrowUpRight } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface AuditData {
    propertyName: string;
    offerPrice: number;
    walkAwayNumber: number;
    strategyScore: number;
    debtDrag: number;
    potentialSavings: number;
    isEliteAlpha?: boolean;
    onVideoClick?: () => void;
}

const AuditSummaryCard: React.FC<{ data: AuditData }> = ({ data }) => {
    const savingsPct = ((data?.offerPrice || 0) - (data?.walkAwayNumber || 0)) / (data?.offerPrice || 1) * 100;
    const isEliteAlpha = (data?.potentialSavings || 0) > 997;
    const tuitionMultiple = Math.floor((data?.potentialSavings || 0) / 997);

    // Comparative Data: Line A (Trap) vs Line B (Academy)
    const chartData = [
        { year: 0, trap: 130000, academy: 135000 },
        { year: 5, trap: 185000, academy: 210000 },
        { year: 10, trap: 240000, academy: 295000 },
        { year: 20, trap: 320000, academy: 480000 },
        { year: 30, trap: 410000, academy: 750000 },
    ];

    return (
        <div className={`font-inter p-8 rounded-[2.5rem] bunker-glass transition-all duration-700 max-w-2xl mx-auto overflow-hidden relative ${isEliteAlpha
            ? 'ring-2 ring-[#eab308]/30 shadow-[0_0_50px_rgba(234,179,8,0.1)]'
            : ''
            }`}>
            {/* Alpha Glow Decorative Element */}
            {isEliteAlpha && (
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#eab308]/20 blur-[120px] rounded-full animate-pulse" />
            )}

            <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                {/* Score Circle - Institutional Strategy Score */}
                <div className="relative flex-shrink-0">
                    <svg className="w-40 h-40 transform -rotate-90">
                        <circle
                            cx="80"
                            cy="80"
                            r="74"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            className="text-slate-800"
                        />
                        <circle
                            cx="80"
                            cy="80"
                            r="74"
                            stroke="currentColor"
                            strokeWidth="12"
                            fill="transparent"
                            strokeDasharray={465}
                            strokeDashoffset={465 - (465 * (data?.strategyScore || 0)) / 10} // Adjusted for 0-10 scale
                            className="text-[#eab308] transition-all duration-1000 ease-out"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="font-montserrat text-4xl font-bold text-white leading-none">
                            {data?.strategyScore ?? 0}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider text-[#eab308] font-semibold mt-1">
                            Strategy Score
                        </span>
                    </div>
                </div>

                {/* Content Section */}
                <div className="flex-grow space-y-6 text-left">
                    <div className="flex justify-between items-start mb-12">
                        <div>
                            <h3 className="text-[10px] font-black text-[#eab308] uppercase tracking-[0.4em] mb-4">Institutional Audit Summary</h3>
                            <h2 className="text-4xl font-montserrat font-black text-white tracking-tighter uppercase">{data?.propertyName ?? 'Unknown Asset'}</h2>
                        </div>
                        <div className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-lg transition-all ${isEliteAlpha
                                ? 'bg-[#eab308] text-[#0b1120] animate-pulse shadow-[0_0_15px_rgba(234,179,8,0.5)]'
                                : 'bg-slate-800 text-slate-500 border border-white/5'
                            }`}>
                            {isEliteAlpha
                                ? `TUITION RECOVERED ${tuitionMultiple}x`
                                : "TUITION RECOVERY IN PROGRESS"}
                        </div>
                    </div>

                    {/* Pricing Progress Bar */}
                    <div className="space-y-3">
                        <div className="flex justify-between text-xs font-semibold">
                            <span className="text-slate-400 uppercase tracking-widest">Pricing Analysis</span>
                            <span className="text-[#eab308] font-bold">Alpha Generated: ${data?.potentialSavings?.toLocaleString() ?? '0'}</span>
                        </div>
                        <div className="relative h-4 w-full bg-slate-800 rounded-full overflow-hidden border border-white/5">
                            <div
                                className="absolute left-0 top-0 h-full bg-[#1e293b]"
                                style={{ width: '100%' }}
                            />
                            <div
                                className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#eab308] to-yellow-600 shadow-[0_0_15px_rgba(234,179,8,0.3)] transition-all duration-1000"
                                style={{ width: `${Math.max(0, 100 - savingsPct)}%` }}
                            />
                        </div>
                        <div className="flex justify-between items-center text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                            <span>Walk Away: ${data?.walkAwayNumber?.toLocaleString() ?? '0'}</span>
                            <span>Offer: ${data?.offerPrice?.toLocaleString() ?? '0'}</span>
                        </div>
                    </div>

                    {/* CapEx Red Flag / Debt Drag */}
                    <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-start gap-4">
                        <div className="p-2 bg-red-500/20 rounded-lg">
                            <AlertTriangle className="w-5 h-5 text-red-500" />
                        </div>
                        <div className="text-left">
                            <h4 className="text-red-500 font-bold text-sm tracking-wide">RED FLAG: CAPEX TRAP</h4>
                            <p className="text-red-400/80 text-[11px] leading-relaxed mt-1">
                                Your $0 estimation is financial suicide. This asset projects a <span className="font-bold">$350/mo unrecoverable cost</span> in dynamic maintenance.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Comparative Chart - The Trap vs The Academy Path */}
            <div className="mt-8 pt-8 border-t border-white/5 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-xs font-bold text-white uppercase tracking-widest text-left">Equity Trajectory: Trap vs Academy Path</h3>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-slate-600" />
                            <span className="text-[10px] text-slate-400 font-bold uppercase italic">The Trap</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-[#eab308]" />
                            <span className="text-[10px] text-[#eab308] font-bold uppercase italic">Academy Path</span>
                        </div>
                    </div>
                </div>

                <div className="h-48 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                            <XAxis
                                dataKey="year"
                                fontSize={10}
                                axisLine={false}
                                tickLine={false}
                                stroke="#475569"
                                tickFormatter={(val) => `Yr ${val}`}
                            />
                            <YAxis hide />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                itemStyle={{ fontSize: '10px', fontWeight: 'bold' }}
                                labelStyle={{ color: '#94a3b8', fontSize: '10px' }}
                            />
                            <Line
                                type="monotone"
                                dataKey="trap"
                                stroke="#475569"
                                strokeWidth={2}
                                dot={false}
                                strokeDasharray="4 4"
                            />
                            <Line
                                type="monotone"
                                dataKey="academy"
                                stroke="#eab308"
                                strokeWidth={3}
                                dot={{ r: 4, fill: '#eab308', strokeWidth: 0 }}
                                activeDot={{ r: 6 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Button Section */}
            <div className="mt-8 flex flex-col gap-4">
                <button className="w-full bg-[#eab308] hover:bg-yellow-500 text-[#0b1120] font-black py-5 px-6 rounded-2xl transition-all duration-300 flex items-center justify-center gap-4 shadow-[0_10px_30px_rgba(234,179,8,0.2)] group transform hover:-translate-y-1">
                    <Zap className="w-6 h-6 fill-[#0b1120] animate-pulse" />
                    <span className="font-montserrat uppercase tracking-[0.2em] text-sm">Unlock Negotiation Protocol (Module 3)</span>
                </button>

                <div className="flex flex-col sm:flex-row gap-4">
                    <button
                        onClick={data.onVideoClick}
                        className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-4 px-6 rounded-xl border border-white/10 transition-all duration-300 flex items-center justify-center gap-2 group"
                    >
                        <Play className="w-4 h-4 fill-white" />
                        <span className="font-montserrat uppercase tracking-wider text-[10px]">View Coaching Report</span>
                    </button>
                    <button className="flex-1 bg-transparent hover:bg-white/5 text-slate-400 font-bold py-4 px-6 rounded-xl border border-white/5 transition-all duration-300">
                        <span className="font-montserrat uppercase tracking-wider text-[10px]">Audit Data Log</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AuditSummaryCard;
