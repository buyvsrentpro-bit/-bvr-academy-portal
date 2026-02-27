import React, { useState } from 'react';
import { FileCheck, Upload, Ban, Check, ShieldCheck } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const MortgagePreCheckTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [checklist, setChecklist] = useState({
        w2s: false,
        paystubs: false,
        bankStatements: false,
        taxReturns: false,
        id: false
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [preQualLetter, setPreQualLetter] = useState<null | { amount: number, date: string }>(null);

    const toggleItem = (key: keyof typeof checklist) => {
        setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const allChecked = Object.values(checklist).every(Boolean);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            const amount = 550000;
            setPreQualLetter({
                amount,
                date: new Date().toLocaleDateString()
            });
            onCalculate(`Pre-Qualification Generated: Verified for purchase details up to ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)}`);
        }, 2000);
    };

    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-lg font-bold text-white mb-2">Pre-Approval Readiness</h3>
                <p className="text-slate-400 text-sm mb-6">Lenders require specific documentation to verify your ability to repay. Gather these documents now to speed up your process.</p>

                <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700">
                    <div className="space-y-4">
                        <ChecklistItem
                            checked={checklist.w2s}
                            onToggle={() => toggleItem('w2s')}
                            label="Last 2 Years of W-2s"
                            desc="Verify steady employment history."
                        />
                        <ChecklistItem
                            checked={checklist.paystubs}
                            onToggle={() => toggleItem('paystubs')}
                            label="Last 30 Days of Pay Stubs"
                            desc="Proof of current income stability."
                        />
                        <ChecklistItem
                            checked={checklist.bankStatements}
                            onToggle={() => toggleItem('bankStatements')}
                            label="2 Months of Bank Statements"
                            desc="Source of funds for down payment."
                        />
                        <ChecklistItem
                            checked={checklist.taxReturns}
                            onToggle={() => toggleItem('taxReturns')}
                            label="Last 2 Years of Tax Returns"
                            desc="Required for self-employed or complex income."
                        />
                        <ChecklistItem
                            checked={checklist.id}
                            onToggle={() => toggleItem('id')}
                            label="Government Issued ID"
                            desc="Driver's License or Passport."
                        />
                    </div>
                </div>
            </div>

            <div className="flex justify-end">
                <button
                    onClick={handleGenerate}
                    disabled={!allChecked || isGenerating || !!preQualLetter}
                    className={`
            px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all
            ${allChecked && !preQualLetter
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 text-white'
                            : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
          `}
                >
                    {isGenerating ? (
                        <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                            <span>Verifying Documents...</span>
                        </>
                    ) : preQualLetter ? (
                        <>
                            <Check className="w-5 h-5" />
                            <span>Pre-Check Complete</span>
                        </>
                    ) : (
                        <>
                            <ShieldCheck className="w-5 h-5" />
                            <span>Generate Simul-Qual™ Letter</span>
                        </>
                    )}
                </button>
            </div>

            {!allChecked && (
                <div className="flex items-center gap-2 text-rose-400 text-xs bg-rose-900/10 p-3 rounded-lg max-w-fit ml-auto">
                    <Ban className="w-4 h-4" />
                    <span>Complete checklist to unlock pre-qualification</span>
                </div>
            )}

            {preQualLetter && (
                <div className="bg-white text-slate-900 p-8 rounded-xl shadow-2xl animate-in slide-in-from-bottom-4 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#eab308] to-yellow-600"></div>
                    <div className="flex justify-between items-start mb-8">
                        <div>
                            <h2 className="text-2xl font-serif font-bold text-slate-800">Pre-Qualification Summary</h2>
                            <p className="text-slate-500 text-sm">Issued: {preQualLetter.date}</p>
                        </div>
                        <div className="border-4 border-slate-200 rounded-full p-1">
                            <div className="bg-slate-100 rounded-full p-2">
                                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6 mb-8">
                        <p className="text-slate-600 leading-relaxed">
                            Based on the preliminary documentation review, the borrower is pre-qualified for a residential mortgage loan with a purchase price up to:
                        </p>
                        <div className="text-4xl font-black text-slate-900 tracking-tight">
                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(preQualLetter.amount)}
                        </div>
                        <p className="text-xs text-slate-400">
                            * This is not a commitment to lend. Final approval is subject to full underwriting review.
                        </p>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1 bg-slate-50 p-4 rounded-lg">
                            <div className="text-xs uppercase text-slate-500 font-bold mb-1">DTI Ratio</div>
                            <div className="text-lg font-bold text-slate-800">Verified &lt; 36%</div>
                        </div>
                        <div className="flex-1 bg-slate-50 p-4 rounded-lg">
                            <div className="text-xs uppercase text-slate-500 font-bold mb-1">Credit Check</div>
                            <div className="text-lg font-bold text-slate-800">Passed</div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const ChecklistItem = ({ checked, onToggle, label, desc }: { checked: boolean, onToggle: () => void, label: string, desc: string }) => (
    <div
        onClick={onToggle}
        className={`flex items-start gap-4 p-4 rounded-xl border transition-all cursor-pointer group ${checked ? 'bg-emerald-900/10 border-emerald-500/30' : 'bg-slate-800 border-slate-700 hover:border-slate-600'}`}
    >
        <div className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${checked ? 'bg-emerald-500 border-emerald-500' : 'border-slate-500 group-hover:border-slate-400'}`}>
            {checked && <Check className="w-4 h-4 text-white" />}
        </div>
        <div>
            <h4 className={`font-bold text-sm ${checked ? 'text-emerald-400' : 'text-slate-200'}`}>{label}</h4>
            <p className="text-slate-400 text-xs">{desc}</p>
        </div>
    </div>
);

export default MortgagePreCheckTool;
