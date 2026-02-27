import React, { useState } from 'react';
import { BadgeDollarSign, Building2, Flag, Check, X } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const LoanOptionsTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [creditSc, setCreditSc] = useState(720);
    const [downPmt, setDownPmt] = useState(5);
    const [selectedLoan, setSelectedLoan] = useState<string | null>(null);

    const loanTypes = [
        {
            id: 'conventional',
            name: 'Conventional',
            icon: <Building2 className="w-6 h-6 text-blue-400" />,
            minScore: 620,
            minDown: 3,
            pros: ['No PMI with 20% down', 'Flexible terms'],
            cons: ['Higher rates for low credit scores']
        },
        {
            id: 'fha',
            name: 'FHA Loan',
            icon: <BadgeDollarSign className="w-6 h-6 text-emerald-400" />,
            minScore: 580,
            minDown: 3.5,
            pros: ['Easier credit requirements', 'Low down payment'],
            cons: ['MIP (Mortgage Insurance) stays for life of loan']
        },
        {
            id: 'va',
            name: 'VA Loan',
            icon: <Flag className="w-6 h-6 text-red-400" />,
            minScore: 580,
            minDown: 0,
            pros: ['0% Down Payment', 'No PMI', 'Lower Rates'],
            cons: ['Only for Veterans/Active Duty']
        }
    ];

    const handleSelect = (loanName: string) => {
        setSelectedLoan(loanName);
        onCalculate(`Loan Strategy: Selected ${loanName} as preferred financing option.`);
        // Immediate completion sync
        onComplete?.();
    };

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Mortgage Program Matrix</h3>
                <p className="text-slate-400 text-sm mb-6">Compare loan types based on your profile to find the best fit.</p>

                <div className="flex flex-wrap gap-4 mb-8 p-4 bg-slate-800 rounded-xl border border-slate-700">
                    <div className="space-y-2 flex-1 min-w-[150px]">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Your Credit Score</label>
                        <input
                            type="number"
                            value={creditSc}
                            onChange={(e) => setCreditSc(Number(e.target.value))}
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white outline-none focus:border-blue-500"
                        />
                    </div>
                    <div className="space-y-2 flex-1 min-w-[150px]">
                        <label className="text-xs font-semibold text-slate-500 uppercase">Down Payment (%)</label>
                        <input
                            type="number"
                            value={downPmt}
                            onChange={(e) => setDownPmt(Number(e.target.value))}
                            className="w-full bg-slate-700 border border-slate-600 rounded-lg p-2 text-white outline-none focus:border-blue-500"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {loanTypes.map((loan) => {
                        const isEligible = creditSc >= loan.minScore && downPmt >= loan.minDown;
                        const isSelected = selectedLoan === loan.name;

                        return (
                            <div
                                key={loan.id}
                                onClick={() => isEligible && handleSelect(loan.name)}
                                className={`
                  relative p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col h-full
                  ${isSelected ? 'bg-blue-900/20 border-blue-500 scale-[1.02]' : 'bg-slate-800 border-slate-700 hover:border-slate-500'}
                  ${!isEligible && 'opacity-50 grayscale cursor-not-allowed'}
                `}
                            >
                                <div className="mb-4 p-3 bg-slate-900 rounded-full w-fit">
                                    {loan.icon}
                                </div>

                                <div className="mb-4">
                                    <h4 className="font-bold text-white text-lg">{loan.name}</h4>
                                    <div className="flex items-center gap-2 mt-2 text-xs">
                                        <span className={`px-2 py-0.5 rounded ${creditSc >= loan.minScore ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                            Min Score: {loan.minScore}
                                        </span>
                                        <span className={`px-2 py-0.5 rounded ${downPmt >= loan.minDown ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                                            Min Down: {loan.minDown}%
                                        </span>
                                    </div>
                                </div>

                                <div className="space-y-2 mb-6 flex-grow">
                                    {loan.pros.map(pro => (
                                        <div key={pro} className="flex items-start gap-2 text-xs text-slate-300">
                                            <Check className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />
                                            <span>{pro}</span>
                                        </div>
                                    ))}
                                    {loan.cons.map(con => (
                                        <div key={con} className="flex items-start gap-2 text-xs text-slate-400">
                                            <X className="w-3 h-3 text-slate-500 mt-0.5 shrink-0" />
                                            <span>{con}</span>
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-auto pt-4 border-t border-slate-700 text-center">
                                    {isEligible ? (
                                        <div className="text-emerald-400 text-sm font-bold flex items-center justify-center gap-2">
                                            {isSelected && <Check className="w-4 h-4" />}
                                            {isSelected ? 'Selected' : 'Select Option'}
                                        </div>
                                    ) : (
                                        <div className="text-rose-400 text-sm font-bold">Requirements Not Met</div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default LoanOptionsTool;
