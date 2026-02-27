import React, { useState, useEffect } from 'react';
import { Key, PartyPopper, PenTool, Sparkles } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const ClosingDayTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [step, setStep] = useState(0);
    const steps = [
        { label: "Sign Documents", icon: <PenTool className="w-5 h-5" /> },
        { label: "Verify Funds", icon: <Sparkles className="w-5 h-5" /> },
        { label: "Get Keys", icon: <Key className="w-5 h-5" /> }
    ];

    useEffect(() => {
        if (step === 3) {
            onCalculate("Closing Day: Officially a homeowner!");
            onComplete?.();
        }
    }, [step, onCalculate, onComplete]);

    return (
        <div className="space-y-6">
            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 text-center relative overflow-hidden">
                <h3 className="text-xl font-black text-white mb-4 uppercase tracking-widest">{step === 3 ? "WELCOME HOME!" : "Closing Day"}</h3>
                {step < 3 ? (
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-slate-900 border border-blue-500/30 flex items-center justify-center text-blue-400">{steps[step].icon}</div>
                        <div className="text-sm text-slate-300 font-bold">{steps[step].label}</div>
                        <button onClick={() => setStep(s => s + 1)} className="px-8 py-3 bg-blue-600 text-white font-black text-xs uppercase rounded-full">Proceed</button>
                    </div>
                ) : (
                    <div className="animate-in zoom-in-50">
                        <PartyPopper className="w-12 h-12 text-yellow-400 mx-auto mb-4 animate-bounce" />
                        <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 text-xs text-white">Your journey is complete. Welcome home.</div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ClosingDayTool;
