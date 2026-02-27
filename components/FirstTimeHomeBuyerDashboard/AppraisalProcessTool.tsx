import React, { useState } from 'react';
import { DollarSign, AlertCircle, TrendingDown, TrendingUp } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const AppraisalProcessTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [offerPrice, setOfferPrice] = useState(550000);
    const [appraisedValue, setAppraisedValue] = useState(550000);
    const [showResult, setShowResult] = useState(false);

    const gap = offerPrice - appraisedValue;
    const isLow = gap > 0;

    const handleAnalyze = () => {
        setShowResult(true);
        if (isLow) onCalculate(`Appraisal Gap: $${gap.toLocaleString()} shortfall. Plan cash reserves.`);
        else onCalculate(`Appraisal Cleared: Value supports loan amount.`);
        onComplete?.();
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Offer Price</label>
                        <input type="number" value={offerPrice} onChange={(e) => setOfferPrice(Number(e.target.value))} className="w-full bg-slate-700 border-none rounded p-2 text-white text-sm outline-none" />
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl border border-yellow-500/30">
                        <label className="text-[10px] font-bold text-yellow-400 uppercase block mb-1">Appraised Value</label>
                        <input type="number" value={appraisedValue} onChange={(e) => setAppraisedValue(Number(e.target.value))} className="w-full bg-slate-700 border-none rounded p-2 text-white text-sm outline-none font-bold" />
                    </div>
                    <button onClick={handleAnalyze} className="w-full py-3 bg-blue-600 text-white font-bold rounded-lg text-xs uppercase tracking-widest">Analyze Impact</button>
                </div>
                <div className="flex flex-col justify-center">
                    {showResult ? (
                        <div className={`p-6 rounded-xl border animate-in slide-in-from-right-2 ${isLow ? 'bg-rose-900/10 border-rose-500/30' : 'bg-emerald-900/10 border-emerald-500/30'}`}>
                            <h4 className={`text-sm font-bold mb-2 flex items-center gap-2 ${isLow ? 'text-rose-400' : 'text-emerald-400'}`}>
                                {isLow ? <TrendingDown className="w-4 h-4" /> : <TrendingUp className="w-4 h-4" />}
                                {isLow ? 'Appraisal Gap' : 'Appraisal Clear'}
                            </h4>
                            <p className="text-[11px] text-slate-400 leading-relaxed">
                                {isLow ? `Shortfall detected. Consider negotiating price or increasing cash by $${gap.toLocaleString()}.` : "Great news! Property justifies offer price."}
                            </p>
                        </div>
                    ) : (
                        <div className="text-center p-8 border border-dashed border-slate-800 rounded-xl opacity-30"><AlertCircle className="w-8 h-8 mx-auto mb-2" /><span className="text-[10px] uppercase">Simulate Scenario</span></div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AppraisalProcessTool;
