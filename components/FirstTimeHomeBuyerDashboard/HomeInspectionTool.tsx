import React, { useState } from 'react';
import { ClipboardCheck, AlertTriangle } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const HomeInspectionTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [issues, setIssues] = useState<string[]>([]);
    const checklistItems = [
        { category: 'Exterior', items: ['Roof Damage', 'Foundation Cracks', 'Siding Issues'] },
        { category: 'Interior', items: ['Water Stains', 'Window Seals', 'Flooring'] },
        { category: 'Systems', items: ['HVAC Age', 'Electric Panel', 'Plumbing'] },
    ];

    const toggleIssue = (item: string) => {
        setIssues(prev => prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]);
    };

    const handleComplete = () => {
        onCalculate(`Home Inspection: Completed review. ${issues.length} items flagged for repair.`);
        onComplete?.();
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {checklistItems.map((section) => (
                    <div key={section.category} className="bg-slate-800 p-4 rounded-xl border border-slate-700">
                        <h4 className="font-bold text-white mb-3 text-xs uppercase tracking-widest text-emerald-400">{section.category}</h4>
                        <div className="space-y-2">
                            {section.items.map(item => (
                                <div key={item} onClick={() => toggleIssue(item)} className={`text-[10px] p-2 rounded cursor-pointer border transition-all ${issues.includes(item) ? 'bg-rose-900/30 border-rose-500 text-rose-200' : 'bg-slate-700 border-transparent text-slate-400'}`}>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={handleComplete} className="w-full py-4 bg-emerald-600 text-white font-black uppercase tracking-widest text-xs rounded-xl shadow-lg hover:bg-emerald-500 transition-all flex items-center justify-center gap-2">
                <ClipboardCheck className="w-4 h-4" /> Finalize Inspection Report
            </button>
        </div>
    );
};

export default HomeInspectionTool;
