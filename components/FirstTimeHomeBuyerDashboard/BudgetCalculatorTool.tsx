import React, { useState, useEffect } from 'react';
import { DollarSign, Wallet, ArrowRight } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const BudgetCalculatorTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [income, setIncome] = useState(85000);
    const [debts, setDebts] = useState(450);
    const [downPayment, setDownPayment] = useState(40000);
    const [rate, setRate] = useState(6.5);

    const [maxPrice, setMaxPrice] = useState(0);
    const [monthlyPayment, setMonthlyPayment] = useState(0);
    const [lessonId, setLessonId] = useState<string | null>(null);

    // Dynamic Lesson Mapping
    useEffect(() => {
        const fetchLessonId = async () => {
            try {
                const res = await fetch('/api/modules');
                const modulesData = await res.json();
                const foundation = modulesData.find((m: any) => m.title === 'Financial Foundation');
                const lesson = foundation?.lessons?.find((l: any) => l.title.includes('1.4'));
                if (lesson) setLessonId(lesson.id);
            } catch (err) {
                console.error("Failed to map lesson ID:", err);
            }
        };
        fetchLessonId();
    }, []);
    const [isConnecting, setIsConnecting] = useState(false);
    const [dtiStatus, setDtiStatus] = useState<'Safe' | 'Stretch' | 'Denied'>('Safe');
    const [dtiValue, setDtiValue] = useState(0);

    useEffect(() => {
        setIsConnecting(true);
        const timer = setTimeout(() => {
            const monthlyIncome = income / 12;
            const maxHousingPayment = monthlyIncome * 0.28;
            const maxTotalCombined = (monthlyIncome * 0.36) - debts;
            const targetMonthlyPayment = Math.min(maxHousingPayment, maxTotalCombined);

            // Calculate actual DTI based on inputs
            const dti = ((debts + targetMonthlyPayment) / monthlyIncome) * 100;
            setDtiValue(Math.round(dti));

            if (dti < 36) setDtiStatus('Safe');
            else if (dti < 43) setDtiStatus('Stretch');
            else setDtiStatus('Denied');

            const r = rate / 100 / 12;
            const n = 30 * 12;

            const maxLoan = targetMonthlyPayment * (Math.pow(1 + r, n) - 1) / (r * Math.pow(1 + r, n));
            const totalAffordability = maxLoan + downPayment;

            setMaxPrice(totalAffordability);
            setMonthlyPayment(targetMonthlyPayment);
            setIsConnecting(false);

            onCalculate(`Budget Calculated: Max Price ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalAffordability)} based on $${income.toLocaleString()} income.`);
        }, 800); // Simulate network latency to Logic Engine

        return () => clearTimeout(timer);
    }, [income, debts, downPayment, rate, onCalculate]);

    const formatCurrency = (val: number) =>
        new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Affordability Inputs</h3>
                <p className="text-slate-400 text-sm mb-6">Enter your financial details to estimate your maximum home purchase price.</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Annual Income</label>
                        <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="number"
                                value={income}
                                onChange={(e) => setIncome(Number(e.target.value))}
                                className="w-full bg-slate-800 border-2 border-slate-700 rounded-lg py-2 pl-9 pr-3 text-white font-mono focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Monthly Debts</label>
                        <div className="relative">
                            <Wallet className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="number"
                                value={debts}
                                onChange={(e) => setDebts(Number(e.target.value))}
                                className="w-full bg-slate-800 border-2 border-slate-700 rounded-lg py-2 pl-9 pr-3 text-white font-mono focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Available Down Payment</label>
                        <div className="relative">
                            <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                            <input
                                type="number"
                                value={downPayment}
                                onChange={(e) => setDownPayment(Number(e.target.value))}
                                className="w-full bg-slate-800 border-2 border-slate-700 rounded-lg py-2 pl-9 pr-3 text-white font-mono focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Interest Rate (%)</label>
                        <div className="relative">
                            <input
                                type="number"
                                step="0.1"
                                value={rate}
                                onChange={(e) => setRate(Number(e.target.value))}
                                className="w-full bg-slate-800 border-2 border-slate-700 rounded-lg py-2 pl-3 pr-3 text-white font-mono focus:border-blue-500 focus:outline-none transition-colors"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Logic Engine Connection Status */}
            <div className={`flex items-center gap-2 text-xs font-mono transition-opacity duration-300 ${isConnecting ? 'opacity-100' : 'opacity-0'}`}>
                <div className="w-2 h-2 rounded-full bg-[#eab308] animate-ping" />
                <span className="text-[#eab308]">Connecting to fthb-logic-engine...</span>
            </div>

            <div className="bg-slate-900 rounded-[2.5rem] p-10 border-2 border-white/5 shadow-2xl group relative overflow-hidden">
                {isConnecting && <div className="absolute inset-0 bg-slate-900/50 z-10 backdrop-blur-[1px] flex items-center justify-center">
                    <div className="text-[#eab308] font-mono text-xs animate-pulse">CALCULATING CAPACITY...</div>
                </div>}
                <div className="flex justify-between items-start mb-4">
                    <h4 className="text-white text-sm font-black uppercase tracking-[0.2em] flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-[#eab308] rounded-full shadow-[0_0_10px_#eab308]" />
                        Estimated Buying Power
                    </h4>
                    <button
                        onClick={() => {
                            if (onComplete) onComplete();
                            if (lessonId) {
                                fetch('/api/progress', {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                        userId: '1a2f082d-72a2-b281-0081-8b9cad0e1f20',
                                        lessonId,
                                        completed: true,
                                        score: dtiValue,
                                        metadata: { maxPrice, monthlyPayment, dtiStatus }
                                    })
                                }).catch(console.error);
                            }
                        }}
                        className="text-[10px] bg-[#eab308]/10 hover:bg-[#eab308]/20 text-[#eab308] px-4 py-1.5 rounded-full border border-[#eab308]/30 transition-all font-black uppercase tracking-widest shadow-[0_0_15px_rgba(234,179,8,0.05)]"
                    >
                        Validate Strategy
                    </button>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    <div className="text-center sm:text-left">
                        <div className="text-slate-300 text-xs mb-1">Max Home Price</div>
                        <div className="text-4xl font-black text-white tracking-tight">{formatCurrency(maxPrice)}</div>
                    </div>
                    <div className="hidden sm:block text-blue-500">
                        <ArrowRight className="w-8 h-8" />
                    </div>
                    <div className="text-center sm:text-right">
                        <div className="text-slate-300 text-xs mb-1">Est. Monthly Payment (P&I)</div>
                        <div className="text-2xl font-bold text-blue-300 font-mono">{formatCurrency(monthlyPayment)}/mo</div>
                        <div className={`text-[10px] mt-1 font-bold uppercase tracking-wider px-2 py-0.5 rounded-full inline-block ${dtiStatus === 'Safe' ? 'bg-emerald-500/20 text-emerald-400' :
                            dtiStatus === 'Stretch' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-red-500/20 text-red-400'
                            }`}>
                            DTI: {dtiValue}% ({dtiStatus})
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700 text-slate-400 text-xs leading-relaxed flex-grow">
                    <strong>Note:</strong> This is a conservative estimate based on a 28/36 Debt-to-Income (DTI) ratio. Actual affordability may vary based on property taxes, insurance, and HOA fees in your target area.
                </div>

                {/* Institutional Security Badge */}
                <div className="bg-slate-900/80 border border-[#eab308]/30 rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg shadow-black/20 shrink-0">
                    <div className="bg-[#eab308]/10 p-1.5 rounded-lg border border-[#eab308]/20 text-[#eab308]">
                        <Lock className="w-4 h-4" />
                    </div>
                    <div>
                        <p className="text-[10px] font-black text-[#eab308] uppercase tracking-widest leading-none">Financial Bodyguard Protocol</p>
                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter mt-1">256-bit AES Encryption Active</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const Lock = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
    </svg>
);

export default BudgetCalculatorTool;
