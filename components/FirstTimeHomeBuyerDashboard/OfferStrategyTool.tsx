import React, { useState } from 'react';
import { DollarSign, Scale, FileSignature, AlertTriangle, CheckSquare } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const OfferStrategyTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [listPrice, setListPrice] = useState(550000);
    const [offerPrice, setOfferPrice] = useState(550000);
    const [earnestMoney, setEarnestMoney] = useState(1);
    const [contingencies, setContingencies] = useState({ inspection: true, appraisal: true, financing: true });
    const [escalation, setEscalation] = useState(false);
    const [isFinalized, setIsFinalized] = useState(false);

    const calculateStrength = () => {
        let score = 50;
        const priceRatio = offerPrice / listPrice;
        if (priceRatio >= 1.05) score += 20;
        else if (priceRatio >= 1.0) score += 10;
        if (earnestMoney >= 3) score += 10;
        if (!contingencies.inspection) score += 10;
        if (!contingencies.appraisal) score += 10;
        if (!contingencies.financing) score += 15;
        if (escalation) score += 5;
        return Math.min(100, score);
    };

    const strength = calculateStrength();

    const handleGenerate = () => {
        onCalculate(`Offer Strategy: Prepared offer of ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(offerPrice)} (Strength: ${strength}/100)`);
        setIsFinalized(true);
        setTimeout(() => setIsFinalized(false), 3000);
        onComplete?.();
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-6">
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <label className="text-xs font-bold text-slate-500 uppercase mb-2 block">Listing Price</label>
                        <input type="number" value={listPrice} onChange={(e) => setListPrice(Number(e.target.value))} className="w-full bg-slate-700 border border-slate-600 rounded-lg py-2 px-3 text-white outline-none" />
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl border border-emerald-500/30">
                        <label className="text-xs font-bold text-emerald-400 uppercase mb-2 block">Your Offer</label>
                        <input type="number" value={offerPrice} onChange={(e) => setOfferPrice(Number(e.target.value))} className="w-full bg-slate-700 border border-emerald-500/50 rounded-lg py-2 px-3 text-white font-bold outline-none" />
                    </div>
                    <div className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <label className="text-xs font-bold text-slate-500 uppercase mb-3 block">Contingencies</label>
                        <div className="space-y-2">
                            <Checkbox label="Inspection" checked={contingencies.inspection} onChange={() => setContingencies(p => ({ ...p, inspection: !p.inspection }))} />
                            <Checkbox label="Appraisal Gap" checked={!contingencies.appraisal} onChange={() => setContingencies(p => ({ ...p, appraisal: !p.appraisal }))} />
                            <Checkbox label="Financing" checked={contingencies.financing} onChange={() => setContingencies(p => ({ ...p, financing: !p.financing }))} />
                        </div>
                    </div>
                </div>
                <div className="flex-1 flex flex-col bg-slate-900 rounded-2xl p-6 border border-slate-800 items-center justify-center text-center">
                    <div className="text-slate-500 text-xs font-black uppercase mb-2 tracking-widest">Strength</div>
                    <div className={`text-6xl font-black mb-4 ${strength > 75 ? 'text-emerald-400' : 'text-yellow-400'}`}>{strength}<span className="text-2xl opacity-30">/100</span></div>
                    <button onClick={handleGenerate} className="w-full py-4 bg-blue-600 text-white font-black rounded-xl uppercase tracking-widest text-xs hover:bg-blue-500 transition-all">{isFinalized ? "Finalized" : "Finalize Strategy"}</button>
                </div>
            </div>
        </div>
    );
};

const Checkbox = ({ label, checked, onChange }: { label: string, checked: boolean, onChange: () => void }) => (
    <div onClick={onChange} className={`flex items-center gap-3 p-2 rounded border cursor-pointer ${checked ? 'bg-slate-700 border-blue-500' : 'bg-slate-800/50 border-slate-700 opacity-60'}`}>
        <div className={`w-4 h-4 rounded border ${checked ? 'bg-blue-500 border-blue-500' : 'border-slate-500'}`}>{checked && <CheckSquare className="w-3.5 h-3.5 text-white" />}</div>
        <span className="text-xs text-white">{label}</span>
    </div>
);

export default OfferStrategyTool;
