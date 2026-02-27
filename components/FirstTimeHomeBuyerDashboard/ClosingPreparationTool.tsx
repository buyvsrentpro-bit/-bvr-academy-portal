import React, { useState } from 'react';
import { Eye, CheckSquare, Coins, CalendarClock } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const ClosingPreparationTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [cdReviewed, setCdReviewed] = useState(false);
    const [tasks, setTasks] = useState({ wire: false, ids: false });

    const handleReview = () => {
        setCdReviewed(true);
        onCalculate("Closing Prep: CD reviewed. Cash to Close confirmed.");
    };

    return (
        <div className="space-y-6">
            {!cdReviewed ? (
                <div className="bg-slate-800 p-6 rounded-xl border border-blue-500/30">
                    <h3 className="text-sm font-bold text-white mb-2 uppercase tracking-widest text-blue-400">Closing Disclosure</h3>
                    <div className="bg-slate-900 p-4 rounded mb-4 font-mono text-[10px] space-y-1">
                        <div className="flex justify-between border-b border-slate-800 pb-1"><span>Loan Amount</span><span>$440,000</span></div>
                        <div className="flex justify-between font-bold text-yellow-400 pt-1"><span>CASH TO CLOSE</span><span>$124,500</span></div>
                    </div>
                    <button onClick={handleReview} className="w-full py-3 bg-blue-600 text-white text-xs font-black uppercase rounded-lg">Review & Confirm CD</button>
                </div>
            ) : (
                <div className="space-y-4">
                    <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-2 mb-2"><CheckSquare className="w-4 h-4" /> CD Confirmed</div>
                    <Checkbox label="Wire Transfer Scheduled" checked={tasks.wire} onChange={() => setTasks(p => ({ ...p, wire: !p.wire }))} icon={<Coins className="w-3 h-3" />} />
                    <Checkbox label="Photo IDs Ready" checked={tasks.ids} onChange={() => setTasks(p => ({ ...p, ids: !p.ids }))} icon={<CalendarClock className="w-3 h-3" />} />
                    <button
                        disabled={!tasks.wire || !tasks.ids}
                        onClick={() => {
                            onCalculate("Closing Prep: Ready for closing.");
                            onComplete?.();
                        }}
                        className="w-full py-3 bg-emerald-600 disabled:opacity-30 text-white text-xs font-black uppercase rounded-lg"
                    >
                        Ready for Closing
                    </button>
                </div>
            )}
        </div>
    );
};

const Checkbox = ({ label, checked, onChange, icon }: { label: string, checked: boolean, onChange: () => void, icon: React.ReactNode }) => (
    <div onClick={onChange} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${checked ? 'bg-slate-700 border-emerald-500/50' : 'bg-slate-800 border-slate-700'}`}>
        <div className={`w-4 h-4 rounded border ${checked ? 'bg-emerald-500 border-emerald-500' : 'border-slate-500'}`}>{checked && <CheckSquare className="w-3.5 h-3.5 text-white" />}</div>
        <div className="flex items-center gap-2 text-[11px] text-white">{icon} {label}</div>
    </div>
);

export default ClosingPreparationTool;
