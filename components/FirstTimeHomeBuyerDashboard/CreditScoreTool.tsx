import React, { useState, useEffect } from 'react';
import { Gauge, Check, AlertTriangle, XCircle, Info } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const CreditScoreTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [score, setScore] = useState(720);
    const [lessonId, setLessonId] = useState<string | null>(null);

    // Dynamic Lesson Mapping
    useEffect(() => {
        const fetchLessonId = async () => {
            try {
                const res = await fetch('/api/modules');
                const modulesData = await res.json();
                const foundation = modulesData.find((m: any) => m.title === 'Financial Foundation');
                const lesson = foundation?.lessons?.find((l: any) => l.title.includes('1.2'));
                if (lesson) setLessonId(lesson.id);
            } catch (err) {
                console.error("Failed to map lesson ID:", err);
            }
        };
        fetchLessonId();
    }, []);

    const getReadiness = (s: number) => {
        if (s >= 760) return {
            level: 'Excellent',
            color: 'text-emerald-400',
            bg: 'bg-emerald-500',
            msg: 'You qualify for the best interest rates and lowest PMI.',
            loans: ['Conventional (Best Rates)', 'FHA', 'VA', 'Jumbo']
        };
        if (s >= 700) return {
            level: 'Strong',
            color: 'text-blue-400',
            bg: 'bg-blue-500',
            msg: 'You are in a great position for a Conventional loan.',
            loans: ['Conventional', 'FHA', 'VA']
        };
        if (s >= 620) return {
            level: 'Fair',
            color: 'text-yellow-400',
            bg: 'bg-yellow-500',
            msg: 'You meet the standard Minimum for Conventional loans, but rates may be higher.',
            loans: ['FHA (Recommended)', 'Conventional (Higher Rate)', 'VA']
        };
        if (s >= 580) return {
            level: 'Minimum',
            color: 'text-orange-400',
            bg: 'bg-orange-500',
            msg: 'You likely qualify for FHA loans with 3.5% down.',
            loans: ['FHA', 'VA (Conditional)']
        };
        return {
            level: 'Needs Work',
            color: 'text-rose-400',
            bg: 'bg-rose-500',
            msg: 'Focus on paying down balances. Most lenders require at least 580.',
            loans: ['Optimization Horizon Required']
        };
    };

    const analysis = getReadiness(score);

    const handleAnalysisComplete = () => {
        onCalculate(`Credit Analysis: ${score} (${analysis.level}) - Eligible for: ${analysis.loans.join(', ')}`);
    };

    useEffect(() => {
        handleAnalysisComplete();
    }, [score]);

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Mortgage Credit Simulator</h3>
                <p className="text-slate-400 text-sm mb-6">Adjust the slider to see how your credit score impacts your loan options.</p>

                <div className="bg-slate-900/50 rounded-[2.5rem] border border-white/5 p-10 flex flex-col items-center justify-center relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-b from-[#eab308]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                    <div className="relative w-64 h-32 mb-8">
                        <div className="absolute inset-0 bg-slate-800 rounded-t-full overflow-hidden border-b border-white/5">
                            <div
                                className={`absolute top-0 left-0 h-full w-full origin-bottom transition-all duration-1000 ${analysis.bg}`}
                                style={{
                                    transform: `rotate(${(score - 500) / 350 * 180 - 180}deg)`,
                                    background: `conic-gradient(from 180deg, #eab308, #ca8a04)`
                                }}
                            ></div>
                        </div>
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-5xl font-black text-white z-10 tracking-tighter shadow-black/50 drop-shadow-2xl">
                            {score}
                        </div>
                    </div>

                    <input
                        type="range"
                        min="500"
                        max="850"
                        value={score}
                        onChange={(e) => setScore(Number(e.target.value))}
                        className="w-full max-w-sm h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#eab308]"
                    />
                    <div className="w-full max-w-sm flex justify-between text-[10px] text-slate-500 mt-4 font-black uppercase tracking-widest">
                        <span>500</span>
                        <span>850</span>
                    </div>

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
                                        score: score,
                                        metadata: { level: analysis.level }
                                    })
                                }).catch(console.error);
                            }
                        }}
                        className="mt-8 text-[10px] bg-[#eab308] text-black px-6 py-2 rounded-full font-black uppercase tracking-[0.2em] hover:bg-white transition-all shadow-[0_0_20px_rgba(234,179,8,0.2)]"
                    >
                        Lock Tier Readiness
                    </button>
                </div>
            </div>

            <div className={`rounded-xl border p-5 transition-all duration-500 ${analysis.color.replace('text-', 'border-').replace('400', '500')}/30 bg-slate-800/50`}>
                <div className="flex items-start gap-4">
                    <Gauge className={`w-8 h-8 ${analysis.color}`} />
                    <div>
                        <h4 className={`text-lg font-bold ${analysis.color} mb-1`}>{analysis.level} Credit Profile</h4>
                        <p className="text-slate-300 text-sm leading-relaxed mb-3">
                            {analysis.msg}
                        </p>

                        <div className="space-y-2">
                            <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Likely Loan Eligibility</div>
                            <div className="flex flex-wrap gap-2">
                                {analysis.loans.map(loan => (
                                    <span key={loan} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-xs text-slate-300">
                                        {loan === 'Credit Repair Needed' ? <XCircle className="w-3 h-3 text-rose-500" /> : <Check className="w-3 h-3 text-emerald-500" />}
                                        {loan}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {score >= 740 && (
                <div className="flex items-center gap-3 bg-emerald-900/20 border border-emerald-500/20 p-4 rounded-xl">
                    <Info className="w-5 h-5 text-emerald-400 shrink-0" />
                    <p className="text-emerald-200 text-xs">
                        <strong>Pro Tip:</strong> With a score of {score}, you are in the "Golden Tier". You can often waive escrow accounts or negotiate lower origination fees.
                    </p>
                </div>
            )}

            {score < 620 && (
                <div className="flex flex-col gap-3 bg-rose-900/20 border border-rose-500/20 p-4 rounded-xl">
                    <div className="flex items-center gap-3">
                        <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                        <p className="text-rose-200 text-xs font-bold uppercase tracking-tight">Timeline Logic Enabled</p>
                    </div>
                    <p className="text-rose-200 text-xs">
                        <strong>Strategic Note:</strong> Reaching Tier 1 typically requires a 6-12 month optimization horizon. Increasing your score by just {620 - score} points could unlock Conventional financing.
                    </p>
                </div>
            )}
        </div>
    );
};

export default CreditScoreTool;
