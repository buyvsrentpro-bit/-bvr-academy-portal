import React, { useState } from 'react';
import { UploadCloud, CheckCircle, FileText, Lock } from 'lucide-react';

interface Props {
    onCalculate: (result: string) => void;
    onComplete?: () => void;
}

const FinalLoanApprovalTool: React.FC<Props> = ({ onCalculate, onComplete }) => {
    const [docs, setDocs] = useState([
        { id: 1, name: 'Latest Pay Stubs', status: 'pending' },
        { id: 2, name: 'Bank Statements', status: 'pending' },
        { id: 3, name: 'Insurance Binder', status: 'pending' },
    ]);
    const [isApproved, setIsApproved] = useState(false);

    const handleUpload = (id: number) => {
        setDocs(prev => prev.map(d => d.id === id ? { ...d, status: 'uploaded' } : d));
    };

    const handleSubmit = () => {
        setIsApproved(true);
        onCalculate("Final Loan Approval: Clear to Close (CTC) issued!");
        onComplete?.();
    };

    const allUploaded = docs.every(d => d.status === 'uploaded');

    return (
        <div className="space-y-6">
            <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Underwriting</h3>
                <div className="space-y-2 mb-6">
                    {docs.map(doc => (
                        <div key={doc.id} className="flex items-center justify-between p-3 bg-slate-900/50 rounded-lg border border-slate-700">
                            <span className={`text-[11px] ${doc.status === 'uploaded' ? 'text-emerald-400 opacity-50' : 'text-slate-300'}`}>{doc.name}</span>
                            {doc.status === 'pending' ? (
                                <button onClick={() => handleUpload(doc.id)} className="px-2 py-1 text-[10px] bg-blue-600 text-white rounded"><UploadCloud className="w-3 h-3" /></button>
                            ) : (
                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                            )}
                        </div>
                    ))}
                </div>
                {isApproved ? (
                    <div className="bg-emerald-900/20 border border-emerald-500/50 p-4 rounded-xl text-center"><Lock className="w-6 h-6 text-emerald-400 mx-auto mb-2" /><div className="text-sm font-black text-white">CLEAR TO CLOSE</div></div>
                ) : (
                    <button disabled={!allUploaded} onClick={handleSubmit} className="w-full py-3 bg-emerald-600 disabled:bg-slate-700 text-white text-xs font-bold rounded-lg uppercase">Submit for CTC</button>
                )}
            </div>
        </div>
    );
};

export default FinalLoanApprovalTool;
